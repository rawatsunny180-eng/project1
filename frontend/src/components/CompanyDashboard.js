import React, { useState, useEffect } from 'react';
import { searchCrops, buyCrop } from '../services/api';

// Note: The handleLogout function is no longer needed here, 
// as it's handled by the parent page component (CompanyDashboardPage.js)

const CompanyDashboard = () => {
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');

  // This useEffect hook handles fetching crops.
  // The debounce timer (setTimeout) is preserved to prevent excessive API calls while typing.
  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await searchCrops({ name: search, location: location });
        setCrops(res.data);
      } catch (err) {
        // Error handling for the API call is preserved.
        console.error(err);
      }
    };

    const timer = setTimeout(() => fetchCrops(), 500);
    return () => clearTimeout(timer);
  }, [search, location]);

  // The handleBuy function is preserved with its original logic.
  const handleBuy = async (id) => {
    try {
      await buyCrop(id);
      // Re-fetch the crops list to show the "Sold" status update
      const res = await searchCrops({ name: search, location: location });
      setCrops(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to purchase crop. It may have already been sold.');
    }
  };

  return (
    <>
      {/* Search Form with new theme styling */}
      <div className="dashboard-form-container">
        <h3>Search for Available Crops</h3>
        <div className="dashboard-form-row">
          <input 
            type="text" 
            placeholder="Search by crop name..." 
            onChange={(e) => setSearch(e.target.value)} 
            className="auth-input" 
          />
          <input 
            type="text" 
            placeholder="Filter by farmer location..." 
            onChange={(e) => setLocation(e.target.value)} 
            className="auth-input" 
          />
        </div>
      </div>

      {/* Crop List with new theme styling */}
      <h2 className="dashboard-list-header">Available Crops</h2>
      <ul className="dashboard-list">
        {crops.length > 0 ? (
          crops.map(crop => (
            <li key={crop._id} className="dashboard-list-item">
              <div className="crop-info">
                {/* All crop data display is preserved */}
                <p className="crop-name">{crop.name}</p>
                <p className="crop-details">${crop.cost} — {crop.quantity}</p>
                <p className="farmer-details">From: {crop.farmer.location} (Sold by: {crop.farmer.email})</p>
              </div>
              <button onClick={() => handleBuy(crop._id)} className="dashboard-form-button">
                Buy
              </button>
            </li>
          ))
        ) : (
          <p>No crops match your search criteria.</p>
        )}
      </ul>
    </>
  );
};

export default CompanyDashboard;