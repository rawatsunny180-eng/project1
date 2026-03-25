import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');

    try {
      // 1. Await the API call
      const res = await login(formData);

      // 2. DEBUG: Log the entire response data to the console
      console.log('Login response from backend:', res.data);

      // 3. Store the token
      localStorage.setItem('token', res.data.token);

      // 4. Check the role from the response and navigate
      if (res.data.role === 'Farmer') {
        navigate('/farmer/profile');
      } else if (res.data.role === 'Company') {
        navigate('/company/dashboard');
      } else {
        // This case should not be hit if backend is correct
        setError('Could not determine user role. Please contact support.');
      }
    } catch (err) {
      console.error("Login failed:", err.response ? err.response.data : err);
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <form onSubmit={onSubmit}>
      {/* ... your input fields ... */}
      <input type="email" name="email" placeholder="Email" onChange={onChange} required />
      <input type="password" name="password" placeholder="Password" onChange={onChange} required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Login</button>
      <p>Don't have an account? <Link to="/">Go to Signup</Link></p>
    </form>
  );
};

export default Login;