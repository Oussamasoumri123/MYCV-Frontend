import { createSlice } from "@reduxjs/toolkit";
import axios from "../httpCommon";

export const logout = () => {
  return async function (dispatch) {
    return await axios
      .get("/logout", {
        withCredentials: true,
      })
      .then((res) => dispatch(authActions.notauthentified()))
      .catch((err) => console.log(err));
  };
};

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuth: false,
    isChecking: true,
    user: {
      prenom: "",
      nom: "",
      telephone: 0,
      email: "",
      pays: "",
      profilid: null,
      type: "",
      _id: ""
    },
  },
  reducers: {
    authentified(state, action) {
      state.isAuth = true;
      state.isChecking = false
      state.user = action.payload;
    },
    notauthentified(state) {
      state.isAuth = false;
      state.isChecking = false
      state.user = {
        firstname: "",
        lastname: "",
        phone: 0,
        email: "",
        type: ""
      };
    },
    updateuser(state, action) {
      state.user[action.payload.type] = action.payload.value;
    },
  },
});

export const authActions = authSlice.actions;
export default authSlice;
