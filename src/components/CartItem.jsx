import React from 'react';
import { useDispatch } from 'react-redux';
import { 
  incrementQuantity, 
  decrementQuantity, 
  removeFromCart 
} from '../cartSlice'; // Import all actions
import './CartItem.css'; // For styling

function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p>Price: ${item.price.toFixed(2)}</p>
      </div>
      <div className="cart-item-quantity">
        <button onClick={() => dispatch(decrementQuantity(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(incrementQuantity(item.id))}>+</button>
      </div>
      <div className="cart-item-total">
        <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
      </div>
      <div className="cart-item-remove">
        <button onClick={() => dispatch(removeFromCart(item.id))}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default CartItem;