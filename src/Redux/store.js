import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authReducer";
import profileSlice from "./profileReducer";
import signupSlice from "./signupReducer";
import signinSlice from "./signinReducer";
import posteSlice from "./listePostesNameReducer";
import posteByNameSlice from "./posteByNameReducer";


const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    profil: profileSlice.reducer,
    signup: signupSlice.reducer,
    signin: signinSlice.reducer,
    poste:posteSlice.reducer,
    posteByName:posteByNameSlice.reducer
  },
});

export default store;
