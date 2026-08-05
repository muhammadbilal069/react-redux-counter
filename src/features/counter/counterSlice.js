// src/features/counter/counterSlice.js
// A "slice" bundles together a piece of state, plus the reducers
// (state-changing functions) and actions that operate on it.

import { createSlice } from '@reduxjs/toolkit';

// The initial shape of this slice's state.
const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter', // used as a prefix for generated action types, e.g. "counter/increment"
  initialState,
  reducers: {
    // Redux Toolkit uses Immer internally, so it's safe to "mutate"
    // state directly here — it's converted into a proper immutable update.
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

// Action creators are generated automatically for each reducer above.
export const { increment, decrement, reset } = counterSlice.actions;

// The reducer function itself is the default export — this is what
// gets registered in the store (see app/store.js).
export default counterSlice.reducer;
