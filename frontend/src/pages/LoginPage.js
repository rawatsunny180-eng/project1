import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { login } from '../services/api';
import './LoginPage.css'; // The component's CSS is imported
import logo from '../assets/logo.png'; // <-- 1. Your custom logo is imported

const LoginPage = () => {
  // All state management logic is preserved
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password } = formData;

  // The onChange handler is preserved
  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  // The onSubmit handler with all its logic is preserved
  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await login(formData);
      localStorage.setItem('token', res.data.token);

      if (res.data.role === 'Farmer') {
        navigate('/farmer/profile');
      } else if (res.data.role === 'Company') {
        navigate('/company/dashboard');
      }
    } catch (err) {
      console.error(err.response ? err.response.data : err.message);
      setError('Invalid credentials. Please check your email and password.');
    }
  };

  return (
    // The main JSX structure is preserved
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="auth-header-logo">
          
          {/* 2. The SVG has been replaced with the new logo image */}
          <img src={logo} alt="AgriConnect Logo" className="logo-image" />
          
          <h2>AgriConnect</h2>
        </Link>
        <nav className="auth-nav">
          <div className="auth-nav-links">
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <a href="mailto:22SE02CS041@ppsu.ac.in?subject=Inquiry%20from%20AgriConnect%20Website&body=Hello,%20I%20would%20like%20to%20ask%20about...">Contact Us</a>

          </div>
          <Link to="/" className="auth-nav-button">
            <span>Sign Up</span>
          </Link>
        </nav>
      </header>

      <main className="auth-container">
        {/* The form structure and functionality are preserved */}
        <form onSubmit={onSubmit} className="auth-form-container">
          <h2 className="auth-title">Welcome back</h2>

          <div className="auth-input-group">
            <label className="auth-label">
              <p>Email</p>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="auth-input"
                value={email}
                onChange={onChange}
                required
              />
            </label>
          </div>

          <div className="auth-input-group">
            <label className="auth-label">
              <p>Password</p>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                className="auth-input"
                value={password}
                onChange={onChange}
                required
              />
            </label>
          </div>
          
          {/* Error display is preserved */}
          {error && <p className="auth-error-message">{error}</p>}
          
          <a href="#" className="auth-form-link">Forgot Password?</a>

          <div className="auth-submit-button-container">
            <button type="submit" className="auth-submit-button">
              <span>Login</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default LoginPage;