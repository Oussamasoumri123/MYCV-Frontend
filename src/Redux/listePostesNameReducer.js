

/**
 * @author Dorsaf Elhamedi
 * Création du reducer pour récupérer la liste des postes.
 */

import { createSlice } from "@reduxjs/toolkit";
import axios from "../httpCommon";

const posteSlice = createSlice({
  name: "poste",
  initialState: {
    value: [],
    loading: "",
    error: "",
  },
  /* 
    * @author Dorsaf Elhamedi
    * Les actions disponibles sont :
    * getLoading pour indiquer le chargement, 
    * getSuccess pour mettre à jour l'état avec les données récupérées,
    * getError pour gérer les erreurs.
  */
  reducers: {
    getLoading: (state) => {
      state.loading = true;
      state.error = null;
    },
    getSuccess: (state, action) => {
      state.loading = false;
      state.value = action.payload;
      state.error = null;
    },
    getError: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { getError, getSuccess, getLoading } = posteSlice.actions;
/*
* @author Dorsaf Elhamedi
*La fonction getAllPostes récupère la liste des noms de tous les postes.
*/
export const getAllPostesName = () => async (dispatch) => {
  dispatch(getLoading());
  try {
    const res = await axios.get(
      "/poste/getAllPostes"
    );
    dispatch(getSuccess(res.data.postes));
  } catch (error) {
    dispatch(getError(error.message));
  }
};

export default posteSlice;
