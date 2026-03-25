import React, { useState, useEffect } from 'react';
// We bring back `addCrop` from your original api.js file!
import { getFarmerCrops, addCrop } from '../services/api'; 

const FarmerProfile = () => {
  const [crops, setCrops] = useState([]);
  
  // Use `name` and `cost` to match the database model and the display logic
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    quantity: ''
  });

  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const fetchCrops = async () => {
    try {
      const res = await getFarmerCrops();
      setCrops(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCrops();
  }, []);

  const onChange = e => {
    setStatusMessage('');
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onAddCropSubmit = async e => {
    e.preventDefault();
    setStatusMessage('Submitting...');
    setIsError(false);

    try {
      // Use the existing, working `addCrop` function from your api.js
      // It correctly calls POST /api/farmer/crops
      const res = await addCrop(formData);
      
      setStatusMessage(res.data.msg); // Show the success message
      setFormData({ name: '', cost: '', quantity: '' }); // Clear the form
      fetchCrops(); // Refresh the list

    } catch (err) {
      // This will now correctly catch the "Price too low" error from the server
      setIsError(true);
      // Axios errors are nested under `err.response.data.msg`
      setStatusMessage(err.response?.data?.msg || "An error occurred.");
    }
  };

  return (
    <>
      <div className="dashboard-form-container">
        <h3>Add a New Crop to Sell</h3>
        <form onSubmit={onAddCropSubmit} className="dashboard-form-row">
          {/* Use `name` and `cost` to be consistent */}
          <input type="text" name="name" placeholder="Crop Name" value={formData.name} onChange={onChange} required className="auth-input" />
          <input type="number" name="cost" placeholder="Cost (₹ per kg)" value={formData.cost} onChange={onChange} required className="auth-input" />
          <input type="text" name="quantity" placeholder="Quantity (e.g., 50 kg)" value={formData.quantity} onChange={onChange} required className="auth-input" />
          <button type="submit" className="dashboard-form-button">Add Crop</button>
        </form>
        
        {statusMessage && (
            <p className={`status-message ${isError ? 'error' : 'success'}`}>
                {statusMessage}
            </p>
        )}
      </div>

      <h2 className="dashboard-list-header">Your Crops</h2>
      <ul className="dashboard-list">
        {crops.map(crop => (
          <li key={crop._id} className="dashboard-list-item">
            <div className="crop-info">
              {/* This display logic is now correct and consistent */}
              <p className="crop-name">{crop.name}</p>
              <p className="crop-details">₹{crop.cost} — {crop.quantity}</p>
            </div>
            <div className={`crop-status ${crop.status === 'Sold' ? 'status-sold' : 'status-on-sale'}`}>
              {crop.status}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default FarmerProfile;