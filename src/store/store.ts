import { configureStore } from "@reduxjs/toolkit";
import NotasReducer from "./slices/NotasSlice";

export const storeRedux = configureStore({
  reducer: {
    notasReducer: NotasReducer,
  },
});
