import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import FarmerSignupPage from './pages/FarmerSignupPage';
import CompanySignupPage from './pages/CompanySignupPage';
import LoginPage from './pages/LoginPage';
import FarmerProfilePage from './pages/FarmerProfilePage';
import CompanyDashboardPage from './pages/CompanyDashboardPage';
import ProtectedRoute from './components/ProtectedRoute';
import 'bootstrap/dist/css/bootstrap.min.css';
import About from './pages/About';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import CropSuggestionPage from './pages/CropSuggestionPage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup/farmer" element={<FarmerSignupPage />} />
        <Route path="/signup/company" element={<CompanySignupPage />} />

        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/termsofservice" element={<TermsOfService/>}/>
        <Route path="/crop-suggestion" element={<CropSuggestionPage />} />

        <Route path="/farmer/profile" element={
          <ProtectedRoute role="Farmer">
            <FarmerProfilePage />
          </ProtectedRoute>
        } />
        <Route path="/company/dashboard" element={
          <ProtectedRoute role="Company">
            <CompanyDashboardPage />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;