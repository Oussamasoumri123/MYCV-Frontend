import React, { useState } from "react";
import axios from "../httpCommon";
import { Link, useParams } from "react-router-dom";
import { ReactComponent as KeyIcon } from "./../assets/SVGs/key.svg";
import { ReactComponent as CheckIcon } from "./../assets/SVGs/check.svg";
import Loader from "../components/Loader/Loader";
import TextData from "./../static/fr.json";

/*
 * @Author Baligh ZOGHLAMI
 * change design
 *
 * @Author Oussema EL BENNEY
 */

const HandleResetPassword = () => {
  const [password, setPassword] = useState("");
  const [passwordType, setPasswordType] = useState("password");
  const [errorPassword, seterrorPassword] = useState("");

  const [passwordVerify, setPasswordVerify] = useState("");
  const [passwordVerifyType, setPasswordVerifyType] = useState("password");
  const [errorPasswordVerify, seterrorPasswordVerify] = useState("");

  // if pass is changed show another div with success message
  const [passwordChanged, setPasswordChanged] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const token = useParams().token;

  let passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=§/{}\[\]:;<>,.?~\\-]).{8,}$/;
  const isPassword = (password) => {
    return passwordPattern.test(password);
  };

  const togglePassword = () => {
    if (passwordType === "password") {
      setPasswordType("text");
      return;
    }
    setPasswordType("password");
  };
  const togglePasswordVerify = () => {
    if (passwordVerifyType === "password") {
      setPasswordVerifyType("text");
      return;
    }
    setPasswordVerifyType("password");
  };

  async function handleSubmit(e) {
    e.preventDefault();
    seterrorPassword("");
    seterrorPasswordVerify("");
    var isValid = true;
    if (password.length < 8) {
      seterrorPassword("Password must be at least 8 characters");
      isValid = false;
    } else if (!isPassword(password)) {
      seterrorPassword("Invalid password");
      isValid = false;
    }
    if (password !== passwordVerify) {
      seterrorPasswordVerify("Passwords do not match");
      isValid = false;
    }
    if (isValid) {
      setIsLoading(true);
      await axios
        .post(`/users/handle-reset-password/${token}`, {
          password: password,
          confirm: passwordVerify,
        })
        .then((res) => {
          setPasswordChanged(true);
        })
        .catch((err) => {
          setIsLoading(false);
          alert("Error Server");
        });
    }
  }

  return (
    <div className=" forgotPasswordContainer relative flex items-center justify-center w-full min-h-screen bg-white">
      <Link
        className="absolute left-4 xl:-top-[55px] lg:-top-[35px] -top-[25px]"
        to="/"
      >
        <img
          className="xl:w-[200px] lg:w-[130px] w-[130px] [aspect-ratio:1]"
          src="https://res.cloudinary.com/dwmnu5403/image/upload/v1688379784/Teamwill/assets/logo-teamwill-couleur_ltppsw.svg"
          alt="MDB Logo"
          loading="lazy"
        />
      </Link>
      <div className="w-full md:w-8/12 sm:w-10/12 lg:w-1/2 xl:w-2/6 md:rounded-lg py-14">
        {!passwordChanged ? (
          <div className="flex w-full flex-col px-4">
            <div className="keyIcon mx-auto w-fit bg-[#93a84c32] rounded-full mb-3 p-5">
              <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
                <KeyIcon className="fill-white [aspect-ratio:1] w-[25px]" />
              </div>
            </div>
            <h1 className="mb-7 text-center text-3xl font-bold text-grayTW">
              {TextData.handleChangePassword.title}
            </h1>
            <div className="flex flex-col self-start text-neutral-400 text-base">
              <p className="text-left">
                {TextData.handleChangePassword.InOrderTo}{" "}
                <span className="font-semibold text-grayTW">
                  {TextData.handleChangePassword.protectAccount}
                </span>
                , {TextData.handleChangePassword.makeSure}:
              </p>
              <ul className="list-disc pl-[18px]">
                <li className="text-left">
                  {TextData.handleChangePassword.passwordLength}
                </li>
                <li className="text-left">
                  {TextData.handleChangePassword.passwordPattern}
                </li>
              </ul>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="w-full flex flex-col mt-5 mb-3">
                <label
                  htmlFor="password"
                  className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
                >
                  {TextData.handleChangePassword.newPassword}
                </label>
                <div className="relative flex items-center">
                  <input
                    type={passwordType}
                    className={`w-full border rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ${
                      errorPassword
                        ? "ring-red-400 border-red-300"
                        : "ring-greenTW/70 border-neutral-300"
                    } ring-offset-1`}
                    id="password"
                    name="password"
                    placeholder={TextData.handleChangePassword.newPassword}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      seterrorPassword("");
                    }}
                  />
                  <div
                    className="absolute right-3 cursor-pointer"
                    onClick={togglePassword}
                  >
                    <i
                      className={`fa ${
                        passwordType === "password" ? "fa-eye" : "fa-eye-slash"
                      } text-neutral-500`}
                    ></i>
                  </div>
                </div>

                <p
                  className={`text-danger ${
                    errorPassword ? "visible" : "invisible"
                  } text-sm text-red-500 relative left-1.5 top-0.5 h-5 flex items-center`}
                >
                  {errorPassword}
                </p>
              </div>
              <div className="w-full flex flex-col">
                <label
                  htmlFor="passwordVerify"
                  className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
                >
                  {TextData.handleChangePassword.confirmPassword}
                </label>
                <div className="relative flex items-center w-full">
                  <input
                    type={passwordVerifyType}
                    className={`w-full border rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ${
                      errorPasswordVerify
                        ? "ring-red-400 border-red-300"
                        : "ring-greenTW/70 border-neutral-300"
                    } ring-offset-1`}
                    id="passwordVerify"
                    name="passwordVerify"
                    placeholder={TextData.handleChangePassword.confirmPassword}
                    onChange={(e) => {
                      setPasswordVerify(e.target.value);
                      seterrorPasswordVerify("");
                    }}
                  />
                  <div
                    className="absolute right-3 cursor-pointer"
                    onClick={togglePasswordVerify}
                  >
                    <i
                      className={`fa ${
                        passwordVerifyType === "password"
                          ? "fa-eye"
                          : "fa-eye-slash"
                      } text-neutral-500`}
                    ></i>
                  </div>
                </div>
                <p
                  className={`text-danger ${
                    errorPasswordVerify ? "visible" : "invisible"
                  } text-sm text-red-500 relative left-1.5 top-0.5 h-5 flex items-center`}
                >
                  {errorPasswordVerify}
                </p>
              </div>

              <button
                disabled={isLoading}
                className="w-full h-[42px] rounded-lg mt-[35px] text-white bg-greenTW flex items-center justify-center lg:duration-300 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-transform cursor-pointer"
              >
                {!isLoading ? (
                  TextData.handleChangePassword.submitBtn
                ) : (
                  <Loader size="23px" color="white" border="3px" />
                )}
              </button>

              <p className="relative top-10">
                {TextData.handleChangePassword.backTo}{" "}
                <Link
                  to="/auth/Signin"
                  className="text-greenTW hover:underline"
                >
                  {TextData.handleChangePassword.signIn}
                </Link>
              </p>
            </form>
          </div>
        ) : (
          <div className="flex w-full flex-col px-4 bg-white">
            <div className="keyIcon mx-auto w-fit bg-[#93a84c32] rounded-full mb-3 p-5">
              <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
                <CheckIcon className="fill-white [aspect-ratio:1] w-[25px]" />
              </div>
            </div>
            <h1 className="mb-5 text-center text-3xl font-bold text-grayTW">
              {TextData.handleChangePassword.passwordReset}
            </h1>
            <p className="text-neutral-400">
              {TextData.handleChangePassword.successReset}
              <br />
              {TextData.handleChangePassword.clickBelow}
            </p>
            <Link
              to="/auth/Signin"
              className="w-full h-[46px] rounded-lg mt-[35px] text-white bg-greenTW flex items-center justify-center lg:duration-300 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-transform cursor-pointer"
            >
              {TextData.handleChangePassword.signIn}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default HandleResetPassword;
