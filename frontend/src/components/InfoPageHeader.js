import React from 'react';
import { Link } from 'react-router-dom';
// 1. Remove the logo import - it's no longer needed
// import logo from '../assets/logo.png'; 
import './InfoPageHeader.css';

const InfoPageHeader = () => {
  return (
    <header className="info-header">
      <div className="info-header-left">
        {/* 2. Remove the <img> element */}
        <span className="info-header-name">AgriConnect</span>
      </div>
      <div className="info-header-right">
        <Link to="/" className="info-header-home-button">
          Home
        </Link>
      </div>
    </header>
  );
};

export default InfoPageHeader;