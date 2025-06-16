import { BrowserRouter as Router, Route, Routes, Outlet } from "react-router-dom";
import React, { useLayoutEffect } from "react"
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ActivationPage from "./pages/ActivationPage";
import Home from "./pages/home";
import UpdateProfileInfo from "./pages/UpdateProfileInfo";
import "./App.css";
import Navbar from "./components/Navbar";
import CreateProfileLayout from "./pages/CreateProfileLayout";
import ImageUploadStep from "./components/CreateProfile/ImageUploadCreateStep";
import InfoStep from "./components/CreateProfile/InfoCreateStep";
import SkillsStep from "./components/CreateProfile/SkillsCreateStep";
import ExpertiseStep from "./components/CreateProfile/ExpertiseCreateStep";
import ProjectsStep from "./components/CreateProfile/ProjectsCreateStep";
import { useDispatch } from "react-redux"
import { profileActions } from "./Redux/profileReducer"
import { authActions } from "./Redux/authReducer"
import Layout from "./adminDash/adminDashRouter"
import ResetPasswordRequest from "./pages/ResetPasswordRequest"
import HandleResetPassword from "./pages/HandleResetPassword"
import withAuth from "./components/ProtectedRoutes/withAuth";
import withoutAuth from "./components/ProtectedRoutes/withoutAuth";
import withAdminAuth from "./components/ProtectedRoutes/withAdminAuth";
import withoutAdminAuth from "./components/ProtectedRoutes/withoutAdminAuth"
import AboutUs from "./components/Home/about/aboutPage";
import Utility from "./pages/Utility";
// import axios from "axios"
import axios from './httpCommon';
import { CvUserPreview } from "./components/CVPreview/CvPreview";
import UpdateProfileSkills from "./pages/UpdateProfileSkills";
import UpdateProfileExpertise from "./pages/UpdateProfileExpertise";
import UpdateProfileProjects from "./pages/UpdateProfileProjects";
import SelectLanguageStep from "./components/CreateProfile/SelectLanguageStep";

// @Author Baligh ZOGHLAMI
// ??? split routes to two big routes route1 "/" contain the navbar and the footer and route2 "/auth" contain only the component provided 

function App() {
  const dispatch = useDispatch();
  useLayoutEffect(() => {
    const getAuth = async () => {
      await axios.get("/users/getloggedinuser", {
        withCredentials: true,
      })
        .then((res) => {
          if (res.data?.profil) {
            dispatch(profileActions.getProfil(res.data.profil))
            delete res.data?.profil
          }
          dispatch(authActions.authentified(res.data))
        })
        .catch((err) => {
          dispatch(authActions.notauthentified())
        });
    };
    getAuth()
  }, [dispatch])

  return (
    <div className="App">
      <Router>
        <Routes>
          <Route exact path="/" element={
            <React.Fragment>
              <Navbar />
              <div
                className="w-full"
                style={{ minHeight: window.innerHeight - 156 }}
              >
                <div className="flex flex-col min-h-screen">
                  <Outlet />
                </div>
              </div>
            </React.Fragment>
          }>
            <Route path="" Component={withoutAdminAuth(Home)} />
            <Route path="utility" Component={Utility} />
            <Route path="confirm/:activationCode" Component={withoutAuth(ActivationPage)} />
            <Route path="aboutPage" element={<AboutUs />} />
            <Route path="Profil/create" Component={withAuth(CreateProfileLayout, false)} exact>
              <Route path="*" index element={<ImageUploadStep />} />
              <Route path="select-language" index element={<SelectLanguageStep />} />
              <Route path="infos" element={<InfoStep />} />
              <Route path="skills" element={<SkillsStep />} />
              <Route path="expertise" element={<ExpertiseStep />} />
              <Route path="experience" element={<ProjectsStep />} />
            </Route>
            <Route path="Profil" Component={withAuth(CvUserPreview, true)} />
            <Route path="Profil/update">
              <Route path="info" Component={withAuth(UpdateProfileInfo, true)} />
              <Route path="skills" Component={withAuth(UpdateProfileSkills, true)} />
              <Route path="expertise" Component={withAuth(UpdateProfileExpertise, true)} />
              <Route path="projects" Component={withAuth(UpdateProfileProjects, true)} />
            </Route>
          </Route>

          <Route path="/auth" exact>
            <Route path="Signin" Component={withoutAuth(SignIn)} />
            <Route path="Signup" Component={withoutAuth(SignUp)} />
            <Route path="reset-password" Component={withoutAuth(ResetPasswordRequest)} />
            <Route path="handle-reset-password/:token" element={<HandleResetPassword />} />
          </Route>
          <Route path="/dashboard/*" Component={withAdminAuth(Layout, true)}></Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
