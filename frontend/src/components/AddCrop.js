import React, { useState } from 'react';
import { addCrop } from '../services/api';

const AddCrop = ({ onCropAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    cost: '',
    quantity: '', // Add quantity to the initial state
  });

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await addCrop(formData);
      // Reset all fields after submission
      setFormData({ name: '', cost: '', quantity: '' }); 
      onCropAdded(); // Refresh the crop list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ marginBottom: '2rem' }}>
      <h3>Add a new Crop to Sell</h3>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <input 
          type="text" 
          name="name" 
          placeholder="Crop Name" 
          value={formData.name} 
          onChange={onChange} 
          required 
          style={{ flex: 1, padding: '8px' }}
        />
        <input 
          type="number" 
          name="cost" 
          placeholder="Cost (per unit)" 
          value={formData.cost} 
          onChange={onChange} 
          required 
          style={{ flex: 1, padding: '8px' }}
        />
        {/* ADD THE NEW QUANTITY INPUT FIELD */}
        <input 
          type="text" 
          name="quantity" 
          placeholder="Quantity (e.g., 50 kg)" 
          value={formData.quantity} 
          onChange={onChange} 
          required 
          style={{ flex: 1, padding: '8px' }}
        />
        <button type="submit" style={{ padding: '8px 16px' }}>Add Crop</button>
      </div>
    </form>
  );
};

export default AddCrop;