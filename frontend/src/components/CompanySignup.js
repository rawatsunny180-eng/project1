import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signup } from '../services/api';

const CompanySignup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Company',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');

    try {
      const res = await signup(formData);
      console.log('Signup response from backend:', res.data);
      localStorage.setItem('token', res.data.token);

      // Redirect based on the role received from the backend response
      if (res.data.role === 'Company') {
        navigate('/company/dashboard');
      } else {
        setError('An unexpected error occurred during signup.');
      }
    } catch (err) {
      console.error("Signup failed:", err.response ? err.response.data : err);
      setError(err.response?.data?.msg || 'Signup failed. Please try again.');
    }
  };

  return (
    <form onSubmit={onSubmit}>
      {/* ... your input fields ... */}
      <input type="email" name="email" placeholder="Email" onChange={onChange} required />
      <input type="password" name="password" placeholder="Password" onChange={onChange} required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Sign Up</button>
    </form>
  );
};

export default CompanySignup;