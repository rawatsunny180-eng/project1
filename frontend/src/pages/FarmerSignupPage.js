import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
// import { signup } from '../services/api'; // Assuming you have this file
import './LoginPage.css';
import logo from '../assets/logo.png';

const FarmerSignupPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    location: '',
    role: 'Farmer',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password, location } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    // --- Your signup logic will go here ---
    console.log('Form submitted:', formData);
    // For now, let's navigate to the profile page on successful submission
    navigate('/farmer/profile'); 
  };

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="auth-header-logo">
          <img src={logo} alt="AgriConnect Logo" className="logo-image" />
          <h2>AgriConnect</h2>
        </Link>
        <nav className="auth-nav">
          <div className="auth-nav-links">
            {/* FIX 1: Changed "/termsofservice" to "/terms" to match the router */}
            <Link to="/terms">Terms of Service</Link>
            
            {/* FIX 2: Changed "/cropsuggestion" to "/crop-suggestion" to match the router */}
            <Link to="/crop-suggestion">Help</Link>
          </div>
          <Link to="/login" className="auth-nav-button">
            <span>Log In</span>
          </Link>
        </nav>
      </header>

      <main className="auth-container">
        {/* The form remains exactly the same */}
        <form onSubmit={onSubmit} className="auth-form-container">
          <h2 className="auth-title">Create a Farmer Account</h2>
          <div className="auth-input-group">
            <label className="auth-label">
              <p>Email</p>
              <input type="email" name="email" placeholder="Enter your email" className="auth-input" value={email} onChange={onChange} required />
            </label>
          </div>
          <div className="auth-input-group">
            <label className="auth-label">
              <p>Password</p>
              <input type="password" name="password" placeholder="Create a password (min 6 characters)" className="auth-input" value={password} onChange={onChange} required />
            </label>
          </div>
          <div className="auth-input-group">
            <label className="auth-label">
              <p>Location</p>
              <input type="text" name="location" placeholder="e.g., Dehradun, Ankleshwar or Pauri, Surat" className="auth-input" value={location} onChange={onChange} required />
            </label>
          </div>
          {error && <p className="auth-error-message">{error}</p>}
          <div className="auth-submit-button-container">
            <button type="submit" className="auth-submit-button">
              <span>Create Account</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default FarmerSignupPage;