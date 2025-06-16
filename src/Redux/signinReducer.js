import { createSlice } from "@reduxjs/toolkit";

const signinSlice = createSlice({
  name: "signin",
  initialState: {
    email: "",
    password: "",
  },
  reducers: {
    updateInfo(state, action) {
      state[action.payload.name] = action.payload.value;
    }
  },
});

export const signinActions = signinSlice.actions;
export default signinSlice;
