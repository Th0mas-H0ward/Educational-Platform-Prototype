import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "@/models";

const userInitialState = {
  isAuth: false,
  name: '',
  email: '',
  token: '',
} satisfies User as User

const userSlice = createSlice({
  name: 'user',
  initialState: userInitialState,
  reducers: {
    login(_, action: PayloadAction<Omit<User, 'isAuth'>>) {
      return {
        ...action.payload,
        isAuth: true,
      }
    },
    logout() {
      return userInitialState;
    },
  },
});

export const { login, logout} = userSlice.actions;
export default userSlice.reducer;
