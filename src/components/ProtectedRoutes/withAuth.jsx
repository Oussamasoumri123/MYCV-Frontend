import React from "react";
import { Navigate } from "react-router-dom";
import LoaderPage from "../LoaderPage/LoaderPage";
import { useLocation } from "react-router-dom";
import { connect } from "react-redux";

/*
 * @Author Baligh ZOGHLAMI
 *
 * This function is a higher-order component (HOC) that wraps another component.
 * It is designed to conditionally render the wrapped component based on authentication and profile-related status.
 */
const withAuth = (Component, withProfile) => {
  const AuthComponent = (props) => {
    const location = useLocation();
    if (props.isCheckingAuth) return <LoaderPage />;
    else if (props.isAuth) {
      if (props.userType === "admin") {
        return <Navigate to={`/dashboard`} replace />;
      } else if (withProfile) {
        // ??? withProfile = true => the user must have profile to access the route
        if (props.hasProfil) return <Component {...props} />;
        return <Navigate to={`/profil/create`} replace />;
      } else {
        // ??? withProfile = false => the user can access the route only when he don't have profile
        if (props.hasProfil) return <Navigate to={`/profil`} replace />;
        return <Component {...props} />;
      }
    } else {
      // ??? If the user is not authenticated, redirect to the sign-in page with the current URL encoded.
      const encodedUrl = encodeURIComponent(
        location.pathname + location.search + location.hash
      );
      return <Navigate to={`/auth/Signin?url=${encodedUrl}`} replace />;
    }
  };
  // ??? mapStateToProps is a function that extracts relevant authentication-related state from the Redux store.
  const mapStateToProps = (state) => {
    return {
      isCheckingAuth: state.auth.isChecking,
      isAuth: state.auth.isAuth,
      hasProfil: state.profil.hasProfil,
      userID: state.auth.user._id,
      userType: state.auth.user.type,
    };
  };
  return connect(mapStateToProps)(AuthComponent);
};

export default withAuth;
