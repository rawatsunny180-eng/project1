import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import FarmerProfile from '../components/FarmerProfile';
import './Dashboard.css'; // The shared CSS is imported
import logo from '../assets/logo.png'; // <-- 1. Your custom logo is imported

const FarmerProfilePage = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="dashboard-page">
            <header className="auth-header">
                <Link to="/" className="auth-header-logo">
                    
                    {/* 2. The SVG is replaced with your logo image */}
                    <img src={logo} alt="AgriConnect Logo" className="logo-image" />

                    <h2>AgriConnect</h2>
                </Link>
                <button onClick={handleLogout} className="dashboard-logout-button">
                    Logout
                </button>
            </header>
            <main className="dashboard-container">
                <FarmerProfile />
            </main>
        </div>
    );
};

export default FarmerProfilePage;