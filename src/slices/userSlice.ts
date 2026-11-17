import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  username: string;
  isAuthenticated: boolean;
}

const initialState: UserState = {
  username: "",
  isAuthenticated: false,
};

// Авторизация выполняется обычным axios (без thunk), результат передаётся в Redux вручную
const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<string>) {
      state.username = action.payload;
      state.isAuthenticated = true;
    },
    resetUser(state) {
      state.username = "";
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, resetUser } = userSlice.actions;
export default userSlice.reducer;
