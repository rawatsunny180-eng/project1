const Crop = require('../models/crop.model');

// The MSP 
const mspData = {
  'wheat': 10, 
  'groundnut': 62,
  'moong': 75,
  'jawar': 48,
  'bajra': 51,
  'arhar': 80,
  'urad': 82,
};

exports.addCrop = async (req, res) => {
  const { name, cost, quantity } = req.body;
   
  
  try {
    // --- Data Cleaning and Preparation ---
    // Remove extra whitespace from the name and make it lowercase to match our mspData keys
    const cropNameLower = name.trim().toLowerCase();
    
    // --- THE CRITICAL FIX: Convert the incoming `cost` from a string to a number ---
    const farmerPrice = parseFloat(cost);

    // Also, check if the conversion resulted in a valid number.
    if (isNaN(farmerPrice)) {
      return res.status(400).json({ msg: 'Invalid price. Please enter a valid number.' });
    }

    // --- MSP Validation Logic ---
    // Check if the cleaned crop name exists in our MSP list
    if (mspData.hasOwnProperty(cropNameLower)) {
      const minimumPrice = mspData[cropNameLower];
      
      // Now, we are comparing a number with a number, which is reliable.
      if (farmerPrice < minimumPrice) {
        // If the price is too low, stop here and send the error message.
        console.log(`VALIDATION FAILED: Farmer price (${farmerPrice}) for ${name} is below MSP (${minimumPrice}).`);
        return res.status(400).json({ 
          msg: `Price too low. The Minimum Support Price for ${name} is Rs. ${minimumPrice}/kg.` 
        });
      }
    }
    
    // If the validation passes (or the crop is not in the MSP list), save it.
    console.log(`Validation passed. Saving ${name} to the database.`);
    const newCrop = new Crop({
      name: name, // Save the original capitalized name
      cost: farmerPrice, // Save the converted, numeric price
      quantity: quantity,
      farmer: req.user.id,
    });

    const crop = await newCrop.save();
    
    res.status(201).json({ msg: `${name} listed successfully!`, crop: crop });

  } catch (err) {
    console.error("--- SERVER CATCH BLOCK ERROR ---:", err.message);
    res.status(500).send('Server Error');
  }
};


// The getFarmerCrops function remains unchanged
exports.getFarmerCrops = async (req, res) => {
  try {
    const crops = await Crop.find({ farmer: req.user.id }).sort({ createdAt: -1 });
    res.json(crops);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};