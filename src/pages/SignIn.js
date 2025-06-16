import React, { useEffect, useState } from "react";
import "../css/SignIn.css";
import TextData from '../static/fr.json';
import SideFormBanner from "../components/SideFormBanner/SideFormBanner";
import { Link } from "react-router-dom";
import Loader from "../components/Loader/Loader";
import { ReactComponent as EmpreinteIcon } from "../assets/SVGs/empreinte.svg";
import { useRequest } from "../hooks/useRequest";
import { ReactComponent as AskIcon } from "../assets/SVGs/help.svg";
import Joyride, { ACTIONS, EVENTS, STATUS } from 'react-joyride';
import axios from "axios";

function SignIn() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erroremail, setErrorEmail] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);

  const loginInfo = { email, password };

  const { doRequest: loginRequest, errors: loginErrors, isLoading: isLoadingLogin } = useRequest({
    url: '/login',
    method: 'post',
    body: loginInfo,
    onSuccess: (loginResponse) => {
      localStorage.setItem('userToken', loginResponse.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${loginResponse.token}`;
    window.location.reload();
    },
    onError: (loginError) => {
      if (loginError.response?.data?.message === "Invalid email or password") {
        setErrors(prev => ({ ...prev, password: "Mot de passe incorrect" }));
      }
    },
  });

  const { doRequest: fetchUsersRequest, isLoading: isLoadingFetchUsers } = useRequest({
    url: `/users/${email}`,
    method: 'get',
    onSuccess: async (userResponse) => {
      if (userResponse) {
        await loginRequest();
      } else {
        setErrorEmail(TextData.main.sign.notifications.emailNotFound);
      }
    },
    onError: () => {
      setErrorEmail(TextData.main.sign.notifications.errorServeur || "Erreur serveur");
    }
  });

  const login = async (e) => {
    e.preventDefault();
    setErrors({ email: "", password: "" });
    setErrorEmail("");

    if (!email) {
      setErrors(prev => ({ ...prev, email: "Adresse email requise" }));
      return;
    }
    if (!password) {
      setErrors(prev => ({ ...prev, password: "Mot de passe requis" }));
      return;
    }

    await loginRequest();
  };

  const joyrideSteps = [
    {
      target: '#email',
      content: 'Etape 1: Veuillez entrer votre adresse mail, elle doit respecter le format Teamwill',
      disableBeacon: true
    },
    {
      target: '#password',
      content: 'Etape 2: Veuillez entrer votre mot de passe',
      disableBeacon: true
    },
    {
      target: '.joyride-submit',
      content: 'Etape 3: Cliquez sur le bouton de connexion pour accéder à votre espace',
      disableBeacon: true
    }
  ];

  useEffect(() => {
    const joyrideShown = localStorage.getItem('joyrideShownSignIn');
    if (!joyrideShown) {
      setJoyrideRun(true);
      localStorage.setItem('joyrideShownSignIn', 'true');
    }
  }, []);

  const resetJoyride = () => {
    localStorage.setItem('joyrideShownSignIn', 'false');
    setStepIndex(0);
    setJoyrideRun(true);
  };

  const handleJoyrideCallback = (data) => {
    const { action, type, status, index } = data;
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {
      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));
    } else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      setJoyrideRun(false);
      setStepIndex(0);
    }
  };

  return (
    <div className="w-full bg-white flex items-start">
      <Joyride
        key={`joyride_${joyrideRun}`}
        steps={joyrideSteps}
        run={joyrideRun}
        continuous
        locale={{ back: "Précédent", close: "Fermer", last: "Terminer", next: "Suivant", skip: "Passer" }}
        showProgress
        showSkipButton
        hideCloseButton
        spotlightClicks
        disableOverlayClose
        disableCloseOnEsc
        styles={{ options: { primaryColor: '#93a84c' } }}
        stepIndex={stepIndex}
        callback={handleJoyrideCallback}
      />

      <SideFormBanner />

      <form onSubmit={login} className="relative ml-auto pt-14 min-h-screen bg-white flex flex-col justify-center items-center lg:w-1/2 w-full">
        <Link className="absolute left-2.5 xl:-top-[55px] lg:-top-[35px] -top-[25px]" to="/">
          <img
            className="xl:w-[200px] lg:w-[130px] w-[100px] [aspect-ratio:1]"
            src="https://res.cloudinary.com/dwmnu5403/image/upload/v1688379784/Teamwill/assets/logo-teamwill-couleur_ltppsw.svg"
            alt="MDB Logo"
            loading="lazy"
          />
        </Link>

        <div className="lg:w-7/12 xl:w-6/12 md:w-6/12 sm:w-8/12 w-10/12 mt-auto">
          <div className="keyIcon mx-auto w-fit bg-[#93a84c32] rounded-full mb-3 p-5">
            <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
              <EmpreinteIcon className="fill-white [aspect-ratio:1] w-[35px]" />
            </div>
          </div>

          <h1 className="mb-14 text-center text-3xl font-bold text-grayTW">{TextData.main.sign.button.login}</h1>

          <div className="flex items-center flex-col w-full">
            <label htmlFor="email" className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]">
              {TextData.main.sign.labels.email}
            </label>
            <input
              required
              type="email"
              id="email"
              name="email"
              placeholder={TextData.main.sign.placeholders.email}
              className="w-full border border-neutral-300 rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="mt-1 w-full relative left-1 text-left text-sm text-red-600">{errors.email}</div>
          </div>

          <div className="flex items-center flex-col w-full mt-7">
            <label htmlFor="password" className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]">
              {TextData.main.sign.labels.password}
            </label>
            <input
              required
              type="password"
              id="password"
              name="password"
              placeholder={TextData.main.sign.placeholders.password}
              className="w-full border border-neutral-300 rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="mt-1 relative left-1 text-left w-full text-sm text-red-600">{errors.password}</div>

            <button
              disabled={isLoadingFetchUsers || isLoadingLogin}
              type="submit"
              className="joyride-submit w-full h-[42px] rounded-lg mt-[35px] text-white bg-greenTW flex items-center justify-center lg:duration-300 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-transform cursor-pointer"
            >
              {!isLoadingLogin ? TextData.main.sign.button.login : <Loader size="23px" color="white" border="3px" />}
            </button>

            <div
              style={{ visibility: erroremail ? "visible" : "hidden" }}
              className="lg:mt-10 mt-5 text-red-500 rounded-md py-[10px] text-sm flex flex-col w-full justify-center bg-red-200/90 px-[10px]"
            >
              {erroremail && (
                <div className="flex items-center">
                  <i className="fa fa-times mr-1 relative top-px" aria-hidden="true"></i>
                  <p className="leading-0">{erroremail}</p>
                </div>
              )}
            </div>
          </div>

          {loginErrors}
        </div>

        <div className="mt-auto flex flex-col mb-5 lg:w-7/12 xl:w-6/12 md:w-6/12 sm:w-8/12 w-10/12">
          <Link to="/auth/reset-password" className="text-grayTW hover:text-greenTW hover:underline decoration-greenTW">
            {TextData.main.sign.links.forgotPassword}
          </Link>
          <Link to="/auth/SignUp" className="text-grayTW hover:text-greenTW hover:underline decoration-greenTW">
            {TextData.main.sign.links.createNewAccount}
          </Link>
          <button type="button" className="absolute right-4 bottom-7">
            <AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" />
          </button>
        </div>
      </form>
    </div>
  );
}

export default SignIn;
