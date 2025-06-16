import React from "react";
import { Navigate } from "react-router-dom";
import LoaderPage from "../LoaderPage/LoaderPage";
import { connect } from "react-redux";

/*
 * @Author Baligh ZOGHLAMI
 *
 * This function is a higher-order component (HOC) that wraps another component.
 * It is designed to conditionally render the wrapped component based on authentication status.
 */
const withoutAdminAuth = (WrappedComponent) => {
  const AuthComponent = (props) => {
    // ??? If the authentication status is being checked, display a loading indicator.
    if (props.isCheckingAuth) return <LoaderPage />;
    // ??? If the user is not authenticated, render the wrapped component.
    else if (props.isAuth){
        if(props.userType !== "admin"){
            return <WrappedComponent {...props} />;
        }else{
            return <Navigate to={`/dashboard`} replace />;
        }
    }
    // ??? If the user is authenticated, redirect to the home page.
    else {
        return <WrappedComponent {...props} />;
    }
  };
  // ??? mapStateToProps is a function that extracts relevant authentication-related state from the Redux store.
  const mapStateToProps = (state) => {
    return {
      isCheckingAuth: state.auth.isChecking,
      isAuth: state.auth.isAuth,
      userType: state.auth.user.type
    };
  };
  return connect(mapStateToProps)(AuthComponent);
};

export default withoutAdminAuth;
