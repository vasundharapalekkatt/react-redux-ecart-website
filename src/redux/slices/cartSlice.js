import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const existingProduct = state.find(item => item.id === action.payload.id);
      if (existingProduct) {
        existingProduct.quantity++;
        existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
      } else {
        state.push({ ...action.payload, quantity: 1, totalPrice: action.payload.price });
      }
    },

    incrementQuantity: (state, action) => {
      const existingProduct = state.find(item => item.id === action.payload);
      if (existingProduct) {
        existingProduct.quantity++;
        existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
      }
    },

    decrementQuantity: (state, action) => {
      const existingProduct = state.find(item => item.id === action.payload);
      if (existingProduct && existingProduct.quantity > 1) {
        existingProduct.quantity--;
        existingProduct.totalPrice = existingProduct.price * existingProduct.quantity;
      } else {
        return state.filter(item => item.id !== action.payload);
      }
    },

    removeCartItem: (state, action) => {
      return state.filter(item => item.id !== action.payload);
    },

    emptyCart: () => {
      return [];
    },
  },
});

export const {
  addToCart,
  incrementQuantity,
  removeCartItem,
  decrementQuantity,
  emptyCart,
} = cartSlice.actions;
export default cartSlice.reducer;
