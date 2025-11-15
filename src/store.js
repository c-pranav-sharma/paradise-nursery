import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice'; // Import the reducer we just made

export const store = configureStore({
  reducer: {
    cart: cartReducer, // This 'cart' name is important!
  },
});