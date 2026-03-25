import React, { useState } from 'react';
import InfoPageHeader from '../components/InfoPageHeader';
import './CropSuggestionPage.css'; // Import the CSS you just created

const CropSuggestionPage = () => {
  const [formData, setFormData] = useState({
    state: '',
    soilType: '',
    phValue: 7.0,
    climate: ''
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [error, setError] = useState(''); // To store any error messages

  const indianStates = [ 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal' ];
  const soilTypes = [ 'Alluvial Soil', 'Black Soil', 'Red and Yellow Soil', 'Laterite Soil', 'Arid Soil', 'Saline Soil', 'Peaty Soil', 'Forest Soil' ];
  const climateTypes = [ 'Tropical Monsoon', 'Arid (Desert)', 'Semi-Arid', 'Humid Subtropical', 'Mountainous' ];

  const handleChange = (e) => {
    setError(''); // Clear previous errors when user changes input
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSuggestionSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setRecommendations([]);

    try {
      const response = await fetch('http://localhost:5000/api/suggest-crops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Sorry, the server is busy. Please try again later.');
      }

      const data = await response.json();
      setRecommendations(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="suggestion-container">
      <InfoPageHeader />
      <div className="suggestion-content">
        <h1>AI Crop Suggestion Tool 🌱</h1>
        <p>Fill in the details about your land, and our AI will recommend the best crops to grow.</p>
        
        <form onSubmit={handleSuggestionSubmit} className="suggestion-form">
          <div className="form-group">
            <label htmlFor="state">State</label>
            <select name="state" id="state" value={formData.state} onChange={handleChange} required>
              <option value="">Select your state...</option>
              {indianStates.map(state => <option key={state} value={state}>{state}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="soilType">Soil Type</label>
            <select name="soilType" id="soilType" value={formData.soilType} onChange={handleChange} required>
              <option value="">Select soil type...</option>
              {soilTypes.map(soil => <option key={soil} value={soil}>{soil}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="phValue">Soil pH Value (1-14)</label>
            <input type="number" name="phValue" id="phValue" value={formData.phValue} onChange={handleChange} min="1" max="14" step="0.1" required />
          </div>

          <div className="form-group">
            <label htmlFor="climate">Primary Climate / Weather</label>
            <select name="climate" id="climate" value={formData.climate} onChange={handleChange} required>
              <option value="">Select climate type...</option>
              {climateTypes.map(climate => <option key={climate} value={climate}>{climate}</option>)}
            </select>
          </div>

          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? 'Analyzing...' : 'Get Suggestions'}
          </button>
        </form>

        <div className="results-section">
          {isLoading && <div className="loader"></div>}
          {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
          {recommendations.length > 0 && (
            <div className="recommendation-list">
              <h2>Recommended Crops:</h2>
              {recommendations.map((rec, index) => (
                <div key={index} className="recommendation-card">
                  <h3>{rec.crop}</h3>
                  <p>{rec.reason}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropSuggestionPage;