import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

const STORAGE_KEY = "paradise-nursery-cart";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Persist the latest cart after every Redux update.
// Keeping this outside the reducer avoids side effects inside reducer logic.
store.subscribe(() => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(store.getState().cart.items)
    );
  } catch {
    // The app remains usable if browser storage is unavailable.
  }
});