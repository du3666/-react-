import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export type UseStateType = {
  username: string;
  nickname: string;
};

const initialState: UseStateType = {
  username: "",
  nickname: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loginReducer: (
      state: UseStateType,
      action: PayloadAction<UseStateType>,
    ) => {
      state;
      return action.payload;
    },
    logoutReducer: () => {
      return initialState;
    },
  },
});

export const { loginReducer, logoutReducer } = userSlice.actions;
export default userSlice.reducer;
