import React from 'react';
import { useDispatch, useSelector } from 'react-redux'; // 1. Import useSelector
import { addToCart } from '../cartSlice';
import './ProductCard.css';

function ProductCard({ plant }) {
  const dispatch = useDispatch();
  
  // 2. Get all cart items
  const cartItems = useSelector((state) => state.cart.cartItems);
  
  // 3. Check if this specific plant is already in the cart
  const isInCart = cartItems.some(item => item.id === plant.id);

  const handleAddToCart = () => {
    dispatch(addToCart(plant));
  };

  return (
    <div className="product-card">
      <img src={plant.image} alt={plant.name} className="product-image" />
      <h4 className="product-name">{plant.name}</h4>
      <p className="product-price">${plant.price.toFixed(2)}</p>
      
      {/* 4. Add the 'disabled' prop and change the text if it's in the cart */}
      <button 
        onClick={handleAddToCart} 
        className="add-to-cart-btn"
        disabled={isInCart} 
      >
        {isInCart ? 'Added to Cart' : 'Add to Cart'}
      </button>
    </div>
  );
}

export default ProductCard;