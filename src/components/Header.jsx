import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux'; // Hook to read from Redux state
import './Header.css'; // For styling



function Header() {
  const location = useLocation();
  
  // Get the cart items from the Redux store
  const cartItems = useSelector((state) => state.cart.cartItems);
  
  // Calculate the total number of items
  const totalItemsInCart = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-logo">
        <Link to="/products">Paradise Nursery</Link>
      </div>
      <nav className="header-nav">
        {/* Conditionally show navigation links */}
        {location.pathname === '/cart' && (
          <Link to="/products">Continue Shopping</Link>
        )}
        {location.pathname === '/products' && (
          <Link to="/cart" className="cart-link">
            {/* You'd replace "Cart" with an actual icon */}
            Cart
            <span className="cart-count">{totalItemsInCart}</span>
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;