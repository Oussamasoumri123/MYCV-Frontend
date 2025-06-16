import { createSlice } from "@reduxjs/toolkit";

const signupSlice = createSlice({
  name: "signup",
  initialState: {
    prenom: "",
    nom: "",
    pays: "",
    telephone: null,
    email: "",
    password: "",
    confirm: "",
    poste: {
      name: "",
      years: null,
    },
    type: "user",
  },
  reducers: {
    updateInfo(state, action) {
      state[action.payload.name] = action.payload.value;
      let prenom = state.prenom.split(" ").join("");
      prenom = prenom.replace(/[^\w\s]/gi, "");
      prenom = prenom.toLowerCase();
      let nom = state.nom.split(" ").join("");
      nom = nom.replace(/[^\w\s]/gi, "");
      nom = nom.toLowerCase();
      state.email = prenom + "." + nom + "@teamwillgroup.com";
    },
    createUser: (state, action) => {
      return { ...state, ...action.payload };
    },
    updateUserPosteName: (state, action) => {
      state.poste.name = action.payload;
    },
    updateUserPosteYears: (state, action) => {
      state.poste.years = action.payload;
    },
  },
});

export const signupActions= signupSlice.actions;
export default signupSlice;
