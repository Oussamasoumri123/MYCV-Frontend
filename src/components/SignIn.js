import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "../httpCommon";
import { signinActions } from "../Redux/signinReducer";
import "../css/SignIn.css";
function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}
function SignIn() {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  // const query = useQuery();
  const history = useNavigate();
  const user = useSelector((state) => state.signin);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);




  const [errors, setErrors] = useState({
    email: "",
    password: ""
  });
  const updateUser = (e) => {
    dispatch(
      signinActions.updateInfo({
        name: e.target.name,
        value: e.target.value,
      })
    );
  };

  let emailPattern = /^[a-zA-Z]+\.[a-zA-Z.]+@teamwillgroup\.com$/;
  let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

  const isTWEmail = (event) => {

    updateUser(event);

    // Fetch the form we want to apply custom Bootstrap validation styles to
    var form = document.querySelectorAll(".needs-validation")[0];
    form.classList.add("was-validated");

    if (event.target.value === "") {
      errors.email = "Champs obligatoire";
    } else if (emailPattern.test(event.target.value) === false) {
      errors.email = "Veuillez entrez un email Teamwill";
    } else {
      delete errors.email;
    }
    event.target.setCustomValidity(errors.email ? errors.email : '');
  }

  const isPassword = (event) => {

    updateUser(event);

    // Fetch the form we want to apply custom Bootstrap validation styles to
    var form = document.querySelectorAll(".needs-validation")[0];
    form.classList.add("was-validated");

    if (passwordPattern.test(event.target.value) === false) {
      errors.password = "Votre mot de passe doit contenir au minimum 8 caractères.";
    } else {
      delete errors.password;
    }
    event.target.setCustomValidity(errors.password ? errors.password : '');
  }

  const login = (e) => {
    e.preventDefault();

    var email = e.target[0].value;
    var password = e.target[1].value;
    var loginInfo = { email, password };

    var form = document.querySelectorAll(".needs-validation")[0];
    form.classList.add("was-validated");

    if (!Object.keys(errors).length) {
      axios
        .get(`/users/` + email)
        .then((res) => {
          if (res.data !== null) {
            // let type = "user";
            // if (res.data.type === "admin") {
            //   type = "admin";
            // }
            axios
            .post("/login", loginInfo, {
              withCredentials: true,
              })
              .then((result) => {
                if (result.data.msg === "success!") {
                  // window.location.reload(false);
                } else {
                  errors.password = "password incorrect";
                }
              })
              .catch((err));
          } else {
            errors.email = "not found";
          }
        })
        .catch((err));
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 m-auto mt-5 bg-white pb-5 pt-5 pe-5 px-5 mb-5 rounded-5">
          <h1 className="mb-5">Se Connecter</h1>
          <div className="container">
            <form onSubmit={login} className="needs-validation" noValidate>

              <div className="row">
                <div className="col-12 mb-3">
                  <label htmlFor="email" className="form-label" style={{ textAlign: "left" }}>Adresse Mail Professionnelle</label>
                  <input required type="email" className="form-control" id="email" name="email" placeholder="prénom.nom@teamwillgroup.com"
                    onChange={(e) => isTWEmail(e)} value={user.email} />
                  <div className="invalid-feedback">{errors.email}</div>
                </div>
              </div>

              <div className="row">
                <div className="col-12 mb-3">
                  <label htmlFor="password" className="form-label" style={{ textAlign: "left" }} >
                    Mot de Passe
                  </label>
                  <input required type="password" className="form-control" id="password" name="password" placeholder="Mot de Passe"
                    onChange={(e) => isPassword(e)} value={user.password} />
                  <div className="invalid-feedback">{errors.password}</div>
                </div>
              </div>

              <br />
              <div className="Search__actions">
                <button className="btn btn-custom rounded-5" type="submit">
                  Log In
                </button>
              </div>
              <br />
              <a href="/Restpass" style={{ color: "black" }}>
                Forgot your password ?
              </a>
              <br />
              <a href="/SignUp" style={{ color: "black" }}>
                Create new account
              </a>
              <br /> <br />
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default SignIn;
