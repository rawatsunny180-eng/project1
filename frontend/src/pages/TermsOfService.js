import React from 'react';
import './About.css'; // Reusing the same CSS file
import homeBackgroundImage from '../assets/home.jpeg'; // Reusing the same background

// 1. Import the reusable header component
import InfoPageHeader from '../components/InfoPageHeader';

const TermsOfService = () => {
  return (
    // 2. The return statement is now correctly structured with a single parent div
    <div className="about-container" style={{ backgroundImage: `url(${homeBackgroundImage})` }}>

      {/* 3. Add the clean, reusable header */}
      <InfoPageHeader />

      {/* The overlay-content div contains all your page text */}
      <div className="overlay-content text-white">
        <h1>Terms of Service</h1>
        <p><strong>Effective Date:</strong> July 2025</p>

        <h4>1. Acceptance of Terms</h4>
        <p>
          {/* 4. Corrected the company name for consistency */}
          By registering, accessing, or using AgriConnect, you agree to these Terms and our Privacy Policy. If you do not agree, you must not use the platform.
        </p>

        <h4>2. User Roles & Responsibilities</h4>
        <ul>
          <li>Farmers must provide accurate crop details and availability.</li>
          <li>Consumers must use the platform responsibly and share valid info.</li>
          <li>You are responsible for keeping your login information secure.</li>
        </ul>

        <h4>3. Account Creation</h4>
        <p>
          All users must register as either a Farmer or Consumer. IDs are assigned as:<br/>
          <strong>Farmer ID:</strong> FA-YYYY-ST-XXXX<br/>
          <strong>Consumer ID:</strong> CO-YYYY-ST-XXXX
        </p>

        <h4>4. Platform Usage</h4>
        <p>
          Misuse such as fraud, spam, or false listings will result in account action including possible termination.
        </p>

        <h4>5. Payments and Transactions</h4>
        <p>
          AgriConnect does not directly handle payments. Disputes must be resolved between buyer and seller.
        </p>

        <h4>6. Content Ownership</h4>
        <p>
          You retain ownership of your content but grant us permission to display it on the platform.
        </p>

        <h4>7. Termination of Use</h4>
        <p>
          AgriConnect may suspend or terminate your account for violations or suspected fraud.
        </p>

        <h4>8. Modifications to the Terms</h4>
        <p>
          We may update these Terms. Continued use of the platform indicates your acceptance of the changes.
        </p>

        <h4>9. Limitation of Liability</h4>
        <p>
          We are not responsible for damages due to third-party services, service disruptions, or user disputes.
        </p>

        <h4>10. Governing Law</h4>
        <p>
          These Terms are governed by the laws of India. Disputes will be handled in courts of Dehradun, Uttarakhand.
        </p>

        <h4>11. Contact Us</h4>
        <p>
          {/* Corrected the email typo */}
          Email us at <strong>support@agriconnect.in</strong> for any concerns regarding these Terms.
        </p>

        <p className="mt-4"><em>Last updated: July 2025</em></p>
      </div>
    </div>
  );
};

export default TermsOfService;