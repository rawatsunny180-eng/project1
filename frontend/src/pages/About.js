import React from 'react';
import './About.css'; // Reusing the shared CSS
import homeBackgroundImage from '../assets/home.jpeg'; // Reusing the shared background

// 1. Import the reusable header component
import InfoPageHeader from '../components/InfoPageHeader';

const About = () => {
  return (
    // Use the imported image variable in the style attribute
    <div className="about-container" style={{ backgroundImage: `url(${homeBackgroundImage})` }}>
      
      {/* 2. Add the clean, reusable header */}
      <InfoPageHeader />

      {/* The old top-right logo image is no longer here */}

      {/* Overlay content - this now uses the margin from About.css to avoid overlap */}
      <div className="overlay-content">
        <h1 className="text-center mb-4 fw-bold text-white">About Us – Agriconnect 🌾</h1>

        <p className="lead text-center text-light">
          Empowering Farmers. Enabling Businesses. Building a Global Agri-Ecosystem.
        </p>

        <hr className="my-4 text-light" />

        <div className="mt-4 text-light">
          <h3 className="fw-semibold">Our Mission</h3>
          <p>
            Agriconnect is committed to transforming the agricultural supply chain by directly connecting farmers to companies.
            By removing middlemen, we ensure <strong>higher profits for farmers</strong> and <strong>reduced raw material costs</strong> for businesses.
          </p>

          <h3 className="fw-semibold mt-4">What We Do</h3>
          <ul>
            <li>Facilitate <strong>direct crop selling</strong> from farmers to industries.</li>
            <li>Ensure <strong>MSP-guaranteed earnings</strong>.</li>
            <li>Guide farmers on <strong>what to grow based on soil and climate</strong>.</li>
          </ul>

          <h3 className="fw-semibold mt-4">Who We Serve</h3>
          <ul>
            <li><strong>Farmers</strong> wanting more profit and independence.</li>
            <li><strong>Companies</strong> sourcing raw crops at fair prices.</li>
          </ul>

          <h3 className="fw-semibold mt-4">Our Founder</h3>
          <p>
            Founded in 2025 by <strong>Sunny Rawat</strong> (born 3rd Sept 2003), Agriconnect was created to bridge the farmer-company gap with transparency and fairness.
          </p>

          <h3 className="fw-semibold mt-4">Looking Ahead</h3>
          <p>
            Our 2025 vision is to <strong>globalize Agriconnect</strong>—so farmers anywhere can connect with businesses worldwide.
          </p>
        </div>

        <hr className="my-4 text-light" />
        <p className="text-center text-light">© 2025 Agriconnect. All rights reserved.</p>
      </div>
    </div>
  );
};

export default About;