import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css'; // Import the new CSS
import logo from '../assets/logo.png'; // Make sure your logo is at src/assets/logo.png

const HomePage = () => {
  // We pass the logo URL to the CSS through an inline style variable
  const heroStyle = {
    '--bg-logo-url': `url(${logo})`,
  };

  return (
    <div className="home-page-container">
      {/* --- Taskbar Header --- */}
      <header className="home-header">
        <img src={logo} alt="AgriConnect Logo" className="logo-image" />
        <h2>AgriConnect</h2>
      </header>
      <hr className="home-divider" />

      <main>
        {/* --- Hero Section with Login/Signup Box --- */}
        <section className="hero-section" style={heroStyle}>
          <div className="hero-box">
            <h1>Welcome to AgriConnect 🌾</h1>
            
            <h3>For Farmers</h3>
            <Link to="/signup/farmer" className="hero-button">Signup as a Farmer</Link>
            
            <h3>For Companies</h3>
            <Link to="/signup/company" className="hero-button">Signup as a Company</Link>
            
            <Link to="/login" className="hero-login-link">Already have an account? Login</Link>
          </div>
        </section>

        {/* --- Features Section --- */}
        <section className="features-section">
          {/* Empowering Farmers */}
          <h2 className="section-title">Empowering Farmers</h2>
          <p className="section-subtitle">
            AgriConnect provides farmers with the tools and platform to thrive in today's market.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01"></path></svg>
              <h3>Higher Profits</h3>
              <p>Maximize your earnings by selling directly to companies and retailers, eliminating intermediaries.</p>
            </div>
            <div className="feature-card">
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
              <h3>Direct Sales</h3>
              <p>Build relationships with buyers and gain valuable feedback on your crops.</p>
            </div>
            <div className="feature-card">
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-2h8zM21 12H11"></path></svg>
              <h3>Efficient Logistics</h3>
              <p>Streamline your logistics with our integrated shipping and delivery solutions.</p>
            </div>
          </div>

          {/* Sourcing Excellence */}
          <h2 className="section-title" style={{ marginTop: '4rem' }}>Sourcing Excellence</h2>
          <p className="section-subtitle">
            AgriConnect enables buyers to access the finest crops with transparency and sustainability.
          </p>
          <div className="features-grid">
            <div className="feature-card">
              <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547a2 2 0 00-.547 1.806l.477 2.387a6 6 0 00.517 3.86l.158.318a6 6 0 00.517 3.86l2.387.477a2 2 0 001.806-.547a2 2 0 00.547-1.806l-.477-2.387a6 6 0 00-.517-3.86l-.158-.318a6 6 0 00-.517-3.86l-2.387-.477a2 2 0 00-.547-1.806zM15 15a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <h3>Fresh, High-Quality Produce</h3>
              <p>Receive the freshest crops directly from the source, ensuring superior quality and taste.</p>
            </div>
            <div className="feature-card">
               <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              <h3>Transparent Sourcing</h3>
              <p>Track the journey of your produce from farm to table, with complete transparency.</p>
            </div>
            <div className="feature-card">
               {/* THIS SVG IS NOW CORRECTED */}
               <svg className="feature-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.969 0-1.858-.5-2.316-1.307l-3.5-7A2 2 0 013.736 10H8V3a1 1 0 112 0v7z"></path></svg>
              <h3>Sustainable Practices</h3>
              <p>Support environmentally friendly farming practices and contribute to a sustainable food system.</p>
            </div>
          </div>
        </section>
      </main>

      {/* --- Footer --- */}
      <footer className="home-footer">
        <div className="footer-links">
          <Link to="/about">About Us</Link>
          <a href="mailto:22SE02CS041@ppsu.ac.in?subject=Inquiry%20from%20AgriConnect%20Website&body=Hello,%20I%20would%20like%20to%20ask%20about...">Contact Us</a>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/termsofservice">Terms Of Service</Link>
        </div>
        <div className="footer-social">
          <a href="#" aria-label="Twitter"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.223.085c.645 1.956 2.52 3.375 4.738 3.418A9.89 9.89 0 010 19.54a13.94 13.94 0 007.548 2.212c9.058 0 14.01-7.502 14.01-14.01 0-.213-.005-.426-.015-.637a10.02 10.02 0 002.45-2.54z"></path></svg></a>
          <a href="#" aria-label="Facebook"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path></svg></a>
          <a href="#" aria-label="Instagram"><svg fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163zm0 1.442c-3.116 0-3.479.012-4.696.068-2.618.118-3.962 1.448-4.08 4.08-.056 1.217-.067 1.575-.067 4.696s.011 3.479.067 4.696c.118 2.632 1.462 3.962 4.08 4.08 1.217.056 1.575.067 4.696.067s3.479-.011 4.696-.067c2.618-.118 3.962-1.448 4.08-4.08.056-1.217.067-1.575.067-4.696s-.011-3.479-.067-4.696c-.118-2.632-1.462-3.962-4.08-4.08-1.217-.056-1.575-.067-4.696-.067zM12 6.837c-2.843 0-5.153 2.31-5.153 5.153s2.31 5.153 5.153 5.153 5.153-2.31 5.153-5.153S14.843 6.837 12 6.837zm0 8.892c-2.063 0-3.738-1.675-3.738-3.738s1.675-3.738 3.738-3.738 3.738 1.675 3.738 3.738-1.675 3.738-3.738 3.738zm4.606-9.198c-.69 0-1.25.56-1.25 1.25s.56 1.25 1.25 1.25 1.25-.56 1.25-1.25-.56-1.25-1.25-1.25z"></path></svg></a>
        </div>
        <p className="footer-copyright">© 2025 AgriConnect. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default HomePage;