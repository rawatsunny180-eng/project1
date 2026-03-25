const Crop = require('../models/crop.model');

exports.searchCrops = async (req, res) => {
    const { name, location } = req.query;
    let query = { status: 'On Sale' };

    if (name) {
        query.name = { $regex: name, $options: 'i' };
    }

    try {
        let cropsQuery = Crop.find(query).populate('farmer', ['location', 'email']);

        if (location) {
            cropsQuery = cropsQuery.exec(function(err, crops) {
                let filteredCrops = crops.filter(crop => crop.farmer.location.toLowerCase().includes(location.toLowerCase()));
                if (err) {
                    console.error(err.message);
                    return res.status(500).send('Server Error');
                }
                res.json(filteredCrops);
            });
        } else {
            const crops = await cropsQuery.exec();
            res.json(crops);
        }

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

exports.buyCrop = async (req, res) => {
  try {
    let crop = await Crop.findById(req.params.id);

    if (!crop) {
      return res.status(404).json({ msg: 'Crop not found' });
    }

    if (crop.status === 'Sold') {
      return res.status(400).json({ msg: 'Crop is already sold' });
    }

    crop.status = 'Sold';
    await crop.save();
    res.json(crop);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};