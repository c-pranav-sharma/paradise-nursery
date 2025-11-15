import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [], // This will be an array of { ...plant, quantity: 1 }
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Action: Add an item to the cart
    addToCart: (state, action) => {
      const itemToAdd = action.payload;
      const existingItem = state.cartItems.find(item => item.id === itemToAdd.id);

      if (existingItem) {
        // If it already exists, just increase the quantity
        existingItem.quantity += 1;
      } else {
        // If it's a new item, add it to the array with quantity 1
        state.cartItems.push({ ...itemToAdd, quantity: 1 });
      }
    },

    // Action: Remove an item completely
    removeFromCart: (state, action) => {
      const itemIdToRemove = action.payload; // Pass the item ID
      state.cartItems = state.cartItems.filter(item => item.id !== itemIdToRemove);
    },

    // Action: Increase quantity of an item
    incrementQuantity: (state, action) => {
      const itemId = action.payload; // Pass the item ID
      const item = state.cartItems.find(item => item.id === itemId);
      if (item) {
        item.quantity += 1;
      }
    },

    // Action: Decrease quantity of an item
    decrementQuantity: (state, action) => {
      const itemId = action.payload; // Pass the item ID
      const item = state.cartItems.find(item => item.id === itemId);
      
      // If item exists and quantity is greater than 1, decrease it
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      } else if (item && item.quantity === 1) {
        // If quantity is 1, remove the item from the cart
        state.cartItems = state.cartItems.filter(item => item.id !== itemId);
      }
    },
  },
});

// Export the actions
export const { 
  addToCart, 
  removeFromCart, 
  incrementQuantity, 
  decrementQuantity 
} = cartSlice.actions;

// Export the reducer
export default cartSlice.reducer;