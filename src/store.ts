import { configureStore } from "@reduxjs/toolkit";
import receiptCategoriesReducer from "./slices/receiptCategoriesSlice";
import userReducer from "./slices/userSlice";

export const store = configureStore({
  reducer: {
    receiptCategories: receiptCategoriesReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
