import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { searchCrops, buyCrop } from '../services/api';
import logo from '../assets/logo.png'; // <-- 1. Your custom logo is imported

// --- All Styles are defined here as JavaScript Objects ---

const styles = {
  // All previous styles are preserved...
  dashboardPage: {
    fontFamily: "'Manrope', 'Noto Sans', sans-serif",
    backgroundColor: '#f8fbfa',
    minHeight: '100vh',
  },
  authHeader: {
    backgroundColor: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottom: '1px solid #e8f2ec',
    padding: '0.75rem 2.5rem',
  },
  authHeaderLogo: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: '#0e1a13',
    textDecoration: 'none',
  },
  // 2. A new style is added for your logo image
  logoImage: {
    height: '2rem', // 32px
    width: 'auto',
  },
  dashboardContainer: {
    maxWidth: '1024px',
    margin: '0 auto',
    padding: '2rem',
  },
  dashboardFormContainer: {
    backgroundColor: '#ffffff',
    padding: '1.5rem',
    borderRadius: '0.75rem',
    border: '1px solid #e8f2ec',
    marginBottom: '2rem',
  },
  formTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#0e1a13',
    marginTop: 0,
    marginBottom: '1rem',
  },
  dashboardFormRow: {
    display: 'flex',
    gap: '1rem',
  },
  authInput: {
    flex: 1,
    borderRadius: '0.75rem',
    color: '#0e1a13',
    backgroundColor: '#f8fbfa',
    border: '1px solid #d1e6d9',
    height: '3rem',
    padding: '1rem',
    fontSize: '1rem',
    boxSizing: 'border-box',
    outline: 'none',
  },
  dashboardListHeader: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0e1a13',
    marginBottom: '1rem',
  },
  dashboardList: {
    listStyle: 'none',
    padding: 0,
  },
  dashboardListItem: {
    backgroundColor: '#ffffff',
    border: '1px solid #e8f2ec',
    borderRadius: '0.75rem',
    padding: '1.5rem',
    marginBottom: '1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'box-shadow 0.2s',
  },
  cropInfo: {},
  cropName: {
    fontSize: '1.125rem',
    fontWeight: '700',
    color: '#0e1a13',
    margin: 0,
  },
  cropDetails: {
    fontSize: '1rem',
    color: '#51946b',
    margin: '0.25rem 0',
  },
  farmerDetails: {
    fontSize: '0.875rem',
    color: '#7d8c84',
    margin: '0.25rem 0',
  },
};

// Component starts here
const CompanyDashboardPage = () => {
  // All state and logic are preserved
  const [crops, setCrops] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const navigate = useNavigate();
  const [isLogoutHovered, setLogoutHovered] = useState(false);
  const [buyButtonHoveredId, setBuyButtonHoveredId] = useState(null);

  useEffect(() => {
    const fetchCrops = async () => {
      try {
        const res = await searchCrops({ name: search, location: location });
        setCrops(res.data);
      } catch (err) {
        console.error(err);
        if (err.response && err.response.status === 401) {
          handleLogout();
        }
      }
    };
    const timer = setTimeout(() => fetchCrops(), 500);
    return () => clearTimeout(timer);
  }, [search, location]);

  const handleBuy = async (id) => {
    try {
      await buyCrop(id);
      const res = await searchCrops({ name: search, location: location });
      setCrops(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to purchase crop. It may have already been sold.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const logoutButtonStyle = {
    height: '2.5rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '9999px',
    padding: '0 1.5rem',
    backgroundColor: isLogoutHovered ? '#fbdada' : '#fdecec',
    color: '#dc3545',
    fontSize: '0.875rem',
    fontWeight: '700',
    border: 'none',
    transition: 'background-color 0.2s',
  };
  
  const getBuyButtonStyle = (id) => ({
    height: '3rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '0.75rem',
    padding: '0 1.5rem',
    backgroundColor: buyButtonHoveredId === id ? '#2acf68' : '#38e078',
    color: '#0e1a13',
    fontSize: '0.875rem',
    fontWeight: '700',
    border: 'none',
    transition: 'background-color 0.2s',
  });

  return (
    <div style={styles.dashboardPage}>
      <header style={styles.authHeader}>
        <Link to="/" style={styles.authHeaderLogo}>

          {/* 3. The SVG is replaced with your logo image */}
          <img src={logo} alt="AgriConnect Logo" style={styles.logoImage} />

          <h2 style={{margin: 0}}>AgriConnect</h2>
        </Link>
        <button
          style={logoutButtonStyle}
          onClick={handleLogout}
          onMouseEnter={() => setLogoutHovered(true)}
          onMouseLeave={() => setLogoutHovered(false)}
        >
          Logout
        </button>
      </header>

      <main style={styles.dashboardContainer}>
        {/* The rest of the component's JSX remains exactly the same */}
        <div style={styles.dashboardFormContainer}>
          <h3 style={styles.formTitle}>Search for Available Crops</h3>
          <div style={styles.dashboardFormRow}>
            <input
              type="text"
              placeholder="Search by crop name..."
              onChange={(e) => setSearch(e.target.value)}
              style={styles.authInput}
            />
            <input
              type="text"
              placeholder="Filter by farmer location..."
              onChange={(e) => setLocation(e.target.value)}
              style={styles.authInput}
            />
          </div>
        </div>

        <h2 style={styles.dashboardListHeader}>Available Crops</h2>
        <ul style={styles.dashboardList}>
          {crops.length > 0 ? (
            crops.map(crop => (
              <li key={crop._id} style={styles.dashboardListItem}>
                <div style={styles.cropInfo}>
                  <p style={styles.cropName}>{crop.name}</p>
                  <p style={styles.cropDetails}>${crop.cost} — {crop.quantity}</p>
                  <p style={styles.farmerDetails}>From: {crop.farmer.location} (Sold by: {crop.farmer.email})</p>
                </div>
                <button
                  style={getBuyButtonStyle(crop._id)}
                  onClick={() => handleBuy(crop._id)}
                  onMouseEnter={() => setBuyButtonHoveredId(crop._id)}
                  onMouseLeave={() => setBuyButtonHoveredId(null)}
                >
                  Buy
                </button>
              </li>
            ))
          ) : (
            <p>No crops match your search criteria.</p>
          )}
        </ul>
      </main>
    </div>
  );
};

export default CompanyDashboardPage;