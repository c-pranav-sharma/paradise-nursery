import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; // For styling

function LandingPage() {
  return (
    <div className="landing-page" style={{ backgroundImage: 'url(https://i.imgur.com/example-bg.jpg)' }}>
      <div className="landing-content">
        <h1>Welcome to Paradise Nursery</h1>
        <p>Your one-stop shop for the best houseplants to brighten your home.</p>
        <Link to="/products" className="get-started-btn">
          Get Started
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;