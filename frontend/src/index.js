import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // Assuming you have this for styling
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The call to reportWebVitals() has been removed.