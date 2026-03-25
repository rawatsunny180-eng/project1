import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../services/api';
import './LoginPage.css'; // We reuse the same CSS file
import logo from '../assets/logo.png';

const CompanySignupPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Company',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await signup(formData);
      localStorage.setItem('token', res.data.token);

      if (res.data.role === 'Company') {
        navigate('/company/dashboard');
      }
    } catch (err) {
      console.error(err.response ? err.response.data : err.message);
      setError(err.response?.data?.msg || 'Signup failed. Please try again.');
    }
  };

  return (
    <div className="auth-page">
      <header className="auth-header">
        <Link to="/" className="auth-header-logo">
          <img src={logo} alt="AgriConnect Logo" className="logo-image"/>
            <path d="M4 4H17.3334V17.3334H30.6666V30.6666H44V44H4V4Z" fill="currentColor"></path>
          <h2>AgriConnect</h2>
        </Link>
        <nav className="auth-nav">
          <div className="auth-nav-links">
            <Link to="/termsofservice">Terms Of Service</Link>
            <Link to="/about">About Us</Link>
          </div>
          <Link to="/login" className="auth-nav-button">
            <span>Log In</span>
          </Link>
        </nav>
      </header>

      <main className="auth-container">
        <form onSubmit={onSubmit} className="auth-form-container">
          <h2 className="auth-title">Sign up your company</h2>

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
                placeholder="Create a password"
                className="auth-input"
                value={password}
                onChange={onChange}
                required
              />
            </label>
          </div>
          
          {error && <p className="auth-error-message">{error}</p>}
          
          <div className="auth-submit-button-container">
            <button type="submit" className="auth-submit-button">
              <span>Sign Up</span>
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CompanySignupPage;