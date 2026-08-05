// src/app/store.js
// This file creates and configures the Redux store for the entire app.

import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

// configureStore() sets up the store with good defaults (like Redux DevTools
// support and the Redux Thunk middleware) already built in.
export const store = configureStore({
  reducer: {
    // Every "slice" of state gets its own key here.
    // counterReducer manages everything under state.counter
    counter: counterReducer,
  },
});
