import { configureStore } from '@reduxjs/toolkit'
import counterReducer from '../features/counter/counterSlice'
import cartReducer from "../features/card/cardSlice";

import productsReducer from "../features/products/productsSlice.js";
export const store = configureStore({
  reducer: { counter: counterReducer
    ,  products: productsReducer,


      cart: cartReducer,
  },
 
})