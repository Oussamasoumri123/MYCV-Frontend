

/**
 * @author Dorsaf Elhamedi
 * Création du reducer pour obtenir les détails d'un poste en utilisant son nom.
 */

import { createSlice } from "@reduxjs/toolkit";
import axios from "../httpCommon";

const posteByNameSlice = createSlice({
  name: "posteByName",
  initialState:
{
      value: [], 
      loading: "",
      error: "" 
},
/* 
    * @author Dorsaf Elhamedi
    * Les actions disponibles sont :
    * getLoadingByName pour indiquer le chargement, 
    * getSuccessByName pour mettre à jour l'état avec les données récupérées,
    * getErrorByName pour gérer les erreurs.
  */
  reducers:
  {
    getLoadingByName:(state)=>
    {
      state.loading=true;
      state.error=null
    },
    getSuccessByName:(state,action)=>
    {
      state.loading=false;
      state.value=action.payload;
      state.error=null
    },
    getErrorByName:(state,action)=>
    {
      state.loading=false;
      state.error=action.payload;
    },

  },
});

export const {getErrorByName,getLoadingByName,getSuccessByName } = posteByNameSlice.actions;

/*
* @author Dorsaf Elhamedi
*La fonction getPostesByPosteName obtient les détails d'un poste en utilisant son nom, qui sera sélectionné dans la liste du poste actuel.
*/
export const getPostesByPosteName=(posteName)=> async(dispatch)=>
{
  dispatch(getLoadingByName());
  try{
    const res= await axios.get("/poste/getPosteByPosteName/"+posteName);
    dispatch(getSuccessByName(res.data.message));
    }
  catch(error)
  {
    dispatch(getErrorByName(error.message));
  } 
};


export default posteByNameSlice;
