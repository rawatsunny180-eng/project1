import React from 'react';
import './About.css'; // You can reuse styles from About.css
import homeBackgroundImage from '../assets/home.jpeg'; // Correctly imported background

// 1. Import the reusable header component
import InfoPageHeader from '../components/InfoPageHeader';

const PrivacyPolicy = () => {
  return (
    // 2. This is now the SINGLE parent element for the whole component
    <div className="about-container" style={{ backgroundImage: `url(${homeBackgroundImage})` }}>
      
      {/* 3. Add the clean, reusable header */}
      <InfoPageHeader />

      {/* The old top-right image is removed because the header handles it */}
      
      <div className="overlay-content text-white" style={{ paddingTop: '100px' }}>
        <h1>Privacy Policy</h1>
        <p>
          {/* 4. Corrected the company name for consistency */}
          At <strong>AgriConnect</strong>, your privacy is of the utmost importance to us. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our platform and services.
        </p>

        <h4>1. Information We Collect</h4>
        <ul>
          <li><strong>Personal Information:</strong> Name, email address, phone number, state, and role (farmer or consumer) during registration.</li>
          <li><strong>Transactional Data:</strong> Details of crops listed, orders placed, and messages exchanged.</li>
          <li><strong>Device & Log Data:</strong> IP address, browser type, device ID, location (if allowed), and access times.</li>
          <li><strong>Cookies:</strong> We use cookies and similar tracking technologies to improve user experience and analyze usage trends.</li>
        </ul>

        <h4>2. How We Use Your Information</h4>
        <ul>
          <li>To create and manage user accounts and verify user identity (Farmer ID / Consumer ID).</li>
          <li>To connect farmers and buyers securely and transparently.</li>
          <li>To send service-related notifications, updates, or promotional content (only if opted in).</li>
          <li>To improve our website, services, and user experience using aggregated data.</li>
          <li>To comply with legal obligations and enforce platform policies.</li>
        </ul>

        <h4>3. Data Sharing and Disclosure</h4>
        <p>
          We do not sell or rent your personal information. Your data may only be shared:
        </p>
        <ul>
          <li>With trusted service providers who assist in operations (e.g., payment gateways, logistics) under confidentiality agreements.</li>
          <li>When required by law or to protect AgriConnect's legal rights.</li>
          <li>With your consent, for specific features like crop promotion or marketplace highlights.</li>
        </ul>

        <h4>4. Data Security</h4>
        <p>
          We implement strict security measures to protect your information, including encryption, access control, and regular audits. However, no digital platform is 100% secure, so we encourage strong passwords and responsible sharing.
        </p>

        <h4>5. Your Rights and Choices</h4>
        <ul>
          <li>You can access, update, or delete your personal data by visiting your profile settings.</li>
          <li>You can opt out of non-essential communications anytime.</li>
          <li>To deactivate your account, please contact our support team.</li>
        </ul>

        <h4>6. Third-Party Links</h4>
        <p>
          Our platform may contain links to external websites (e.g., social media or logistics providers). We are not responsible for the privacy practices of those sites and encourage you to review their policies.
        </p>

        <h4>7. Children's Privacy</h4>
        <p>
          AgriConnect is not intended for children under the age of 18. We do not knowingly collect data from minors.
        </p>

        <h4>8. Updates to This Policy</h4>
        <p>
          We may update this Privacy Policy to reflect changes in law or our services. Significant changes will be notified via email or in-app messages.
        </p>

        <p className="mt-4"><em>Last updated: July 2025</em></p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;