import { createSlice } from "@reduxjs/toolkit"
import axios from "../httpCommon"
import { profileActions } from "./profileReducer"

// Updated logout function - no backend call needed for JWT
export const logout = () => {
  return async (dispatch) => {
    try {
      // Make the logout request to clear the server-side cookie
      await axios.post(
        "/logout",
        {},
        {
          withCredentials: true,
        },
      )

      // Clear any client-side storage
      localStorage.removeItem("token")
      localStorage.removeItem("refreshToken")
      sessionStorage.removeItem("token")

      // Clear axios default headers
      delete axios.defaults.headers.common["Authorization"]

      // Dispatch the logout action
      dispatch(authActions.notauthentified())
      dispatch(profileActions.resetProfil())
    } catch (err) {
      // Even if the server request fails, clear the client state
      dispatch(authActions.notauthentified())
      dispatch(profileActions.resetProfil())
    }
  }
}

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
      _id: "",
    },
  },
  reducers: {
    authentified(state, action) {
      state.isAuth = true
      state.isChecking = false
      state.user = action.payload
    },
    notauthentified(state) {
      state.isAuth = false
      state.isChecking = false
      state.user = {
        prenom: "",
        nom: "",
        telephone: 0,
        email: "",
        pays: "",
        profilid: null,
        type: "",
        _id: "",
      }
    },
    updateuser(state, action) {
      state.user[action.payload.type] = action.payload.value
    },
  },
})

export const authActions = authSlice.actions
export default authSlice
