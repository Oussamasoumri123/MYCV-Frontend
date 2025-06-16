import React, { useEffect, useState } from "react";
import "../css/SignIn.css";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { signupActions } from "../Redux/signupReducer";
import { useSnackbar } from "notistack";
import TextData from '../static/fr.json';
import SideFormBanner from "../components/SideFormBanner/SideFormBanner";
import Loader from "../components/Loader/Loader";
import { ReactComponent as AccountIcon } from "../assets/SVGs/account.svg"
import { Link } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import Joyride, { ACTIONS, EVENTS, STATUS } from 'react-joyride';
import { ReactComponent as AskIcon } from "../assets/SVGs/help.svg";
import { ReactComponent as EmailSentIcon } from "./../assets/SVGs/emailSent.svg";

// @Author Baligh ZOGHLAMI
/*
* :::Changes::: 
* Change SignUp Design
*/
function SignUp() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.signup);
  const { enqueueSnackbar } = useSnackbar();
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [signSuccess, setSignSuccess] = useState(false)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // useEffect(() => {
  //   if (sessionStorage.getItem("log")) {
  //     history("/Profil");
  //   }
  // }, [dispatch, history]);

  const [errors, setErrors] = useState({
    prenom: "",
    nom: "",
    telephone: "",
    password: "",
    confirm: "",
  });

  const styles = {
    prenom: "border-neutral-300 focus:ring ring-greenTW/70",
    nom: "border-neutral-300 focus:ring ring-greenTW/70",
    telephone: "border-neutral-300 focus:ring ring-greenTW/70",
    email: "border-neutral-300 focus:ring ring-greenTW/70",
    password: "border-neutral-300 focus:ring ring-greenTW/70",
    confirm: "border-neutral-300 focus:ring ring-greenTW/70",
  };

  const updateUser = (e) => {
    dispatch(
      signupActions.updateInfo({
        name: e.target.name,
        value: e.target.value,
      })
    );
  };

  let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=§/{}[\]:;<>,.?~\\-]).{8,}$/;

  // Validation du mot de passe selon le pattern
  const isPassword = (event) => {
    updateUser(event);
    if (passwordPattern.test(event.target.value) === false) {
      errors.password = "Votre mot de passe doit contenir au minimum 8 caractères à savoir : au moins une lettre minuscule et une lettre majuscule, un caractère spécial et un chiffre.";
      styles.password = "border-red-600 focus:ring ring-red-200";
    } else {
      delete errors.password;
      styles.password = "border-neutral-300 focus:ring ring-greenTW/70";
    }
  }

  // Confirmation du mot de passe 
  const isConfirmedPassword = (event, password) => {
    updateUser(event);
    if (password === event.target.value) {
      delete errors.confirm;
      styles.confirm = "border-neutral-300 focus:ring ring-greenTW/70";
    } else {
      errors.confirm = "Les mots de passe doivent être identiques";
      styles.confirm = "border-red-600 focus:ring ring-red-200";
    }
  };

  // Validation des champs obligatoires
  const isRequired = (event) => {
    updateUser(event);

    if (event.target.value === "") {
      errors[event.target.name] = "Champs obligatoire!";
      styles[event.target.name] = "border-red-600 focus:ring ring-red-200";
    } else {
      delete errors[event.target.name];
      styles[event.target.name] = "border-neutral-300 focus:ring ring-greenTW/70";
    }
  }
  //eslint-disable-next-line
  const { doRequest: getUserRequest, errors: getUserErrors, isLoading: isLoadingGetUser } = useRequest({
    url: '/users/' + user.email,
    method: 'get',
    withCredentials: true,
    onSuccess: async (getUserResponse) => {
      // {"errors":[{"message":"Aucun compte Associé à cet email"}]}
      if (getUserResponse === null && (!Object.keys(errors).length)) {
        await signupRequest();
      } else {
        handleClick();
        // alert(TextData.main.sign.notifications.emailExist);
      }
    },
    onError: (error) => {
      // alert(TextData.main.sign.notifications.errorServeur)
    }
  });

  const { doRequest: signupRequest, errors: signupErrors, isLoading: isLoadingSignup } = useRequest({
    url:  `/register`,
    method: 'post',
    body: user,
    withCredentials: true,
    onSuccess: (signupResponse) => {
      if (signupResponse.errors) {
        setErrors(signupResponse.errors);
      } else {
        handleClickVariant("success");
        setSignSuccess(true)
      }
    },
    onError: (error) => {
      // alert(TextData.main.sign.notifications.errorServeur)
    }
  });


  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!Object.keys(errors).length) {
      await signupRequest();
    }
  };

  const handleClick = () => {
    enqueueSnackbar(TextData.main.sign.notifications.emailExist);
  };

  const handleClickVariant = (variant) => () => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar(TextData.main.sign.notifications.successMessage, { variant });
  };
  /**
 * @Author Anas Zaghouani
 * @Description Joyride interactive user guide for Sign up page
 */
  const joyrideSteps = [
    {
      target: '.joyride-username',
      content: 'Etape 1: Veuillez renseigner votre prénom',
      disableBeacon: true

    },
    {
      target: '.joyride-familyName',
      content: 'Etape 2: Veuillez renseigner votre nom',
      disableBeacon: true

    },
    {
      target: '.joyride-email',
      content: 'Votre email sera généré automatiquement à partir de votre nom et prénom sous le format Teamwill',
      disableBeacon: true
    },
    {
      target: '.joyride-country',
      content: 'Etape 3: Veuillez selectionner votre pays',
      disableBeacon: true

    },
    {
      target: '.joyride-phoneN',
      content: 'Etape 4: Veuillez entrer votre numéro de téléphone',
      disableBeacon: true

    },
    {
      target: '.joyride-password',
      content: 'Etape 5: Veuillez créer votre mot de passe',
      disableBeacon: true
    },
    {
      target: '.joyride-confirm',
      content: 'Etape 6: Veuillez confirmer votre mot de passe en le réécrivant',
      disableBeacon: true
    },
    {
      target: '.joyride-signup',
      content: 'Etape 7: Veuillez confirmer la création de votre compte en cliquant sur ce bouton',
      disableBeacon: true
    }
  ];
  useEffect(() => {
    const joyrideShownSignUp = localStorage.getItem('joyrideShownSignUp');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownSignUp) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownSignUp', 'true');
    }
  }, []);


  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownSignUp', 'false');

    // Set joyrideRun state to true to trigger joyride on the next render
    setStepIndex(0);
    setJoyrideRun(true);
  };
  const handleJoyrideCallback = (data) => {
    const { action, type, status, index } = data;
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {

      // Update state to advance the tour

      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));

    }

    else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {

      // Need to set our running state to false, so we can restart if we click start again.

      setJoyrideRun(false);
      setStepIndex(0);

    }

  };


  return (
    <div className="w-full bg-white flex items-start">
      <SideFormBanner />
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
        styles={{
          options: {
            primaryColor: '#93a84c', // Set the primary color here
          },
        }}
        stepIndex={stepIndex}
        callback={handleJoyrideCallback}
      />

      <form onSubmit={onSubmitHandler} className="relative ml-auto py-14 lg:py-16 min-h-screen bg-white flex flex-col justify-center items-center lg:w-1/2 w-full" noValidate>
        <Link className="absolute left-2.5 xl:-top-[55px] lg:-top-[35px] -top-[25px]" to="/">
          <img
            className="xl:w-[200px] lg:w-[130px] w-[100px] [aspect-ratio:1]"
            src="https://res.cloudinary.com/dwmnu5403/image/upload/v1688379784/Teamwill/assets/logo-teamwill-couleur_ltppsw.svg"
            alt="MDB Logo"
            loading="lazy"
          />
        </Link>
        {(!signSuccess) && <div className="lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12 my-auto">
          <div className="mx-auto w-fit bg-[#93a84c32] rounded-full mb-3 p-5">
            <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
              <AccountIcon className="fill-white [aspect-ratio:1] w-[35px]" />
            </div>
          </div>

          <h1 className="mb-14 text-center text-3xl font-bold text-grayTW">{TextData.main.sign.button.signup}</h1>

          <div className="flex items-center flex-col lg:flex-row lg:space-y-0 space-y-5 lg:gap-3">
            <div className="flex flex-1 items-center flex-col w-full joyride-username">
              <label
                htmlFor="prenom"
                className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
              >
                {TextData.main.sign.labels.name}
              </label>
              <input
                required
                type="text"
                className={`w-full border ${styles.prenom} rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 ring-offset-1`}
                id="prenom"
                name="prenom"
                placeholder={TextData.main.sign.placeholders.name}
                value={user.prenom}
                onChange={(e) => isRequired(e)}
              />
              <div className="mt-1 text-sm text-red-600">{errors.prenom}</div>
            </div>
            <div className="flex flex-1 items-center flex-col w-full joyride-familyName">
              <label
                htmlFor="nom"
                className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
              >
                {TextData.main.sign.labels.familyName}
              </label>
              <input
                required
                type="text"
                className={`w-full border ${styles.nom} rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 ring-offset-1`}
                id="nom"
                name="nom"
                placeholder={TextData.main.sign.placeholders.familyName}
                value={user.nom}
                onChange={(e) => isRequired(e)}
              />
              <div className="mt-1 text-sm text-red-600">{errors.nom}</div>
            </div>
          </div>

          <div className="flex flex-1 items-center flex-col w-full mt-5 joyride-email">
            <label
              htmlFor="email"
              className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
            >
              {TextData.main.sign.labels.email}
            </label>
            <input
              readOnly
              type="email"
              className="w-full bg-neutral-100 border border-neutral-300 rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
              id="email"
              name="email"
              placeholder={TextData.main.sign.placeholders.email}
              value={user.email}
            />
          </div>
          <div className="flex items-center flex-col lg:flex-row lg:space-y-0 space-y-5 lg:gap-3 mt-5 ">
            <div className="flex flex-[3] items-center flex-col w-full joyride-country">
              <label
                htmlFor="pays"
                className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
              >
                {TextData.main.sign.labels.country.empty.label}
              </label>
              <select
                className="w-full border border-neutral-300 rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                id="pays"
                name="pays"
                value={user.pays}
                onChange={(e) => isRequired(e)}
                required
              >
                <option className="text-greenTW" selected value="">{TextData.main.sign.labels.country.empty.label}</option>
                <option className="text-greenTW" value={TextData.main.sign.labels.country.tunisia.value}>{TextData.main.sign.labels.country.tunisia.label}</option>
                <option className="text-greenTW" value={TextData.main.sign.labels.country.france.value}>{TextData.main.sign.labels.country.france.label}</option>
              </select>
              <div className="mt-1 text-sm text-red-600">{errors.pays}</div>
            </div>
            <div className="flex flex-[5] items-center flex-col w-full joyride-phoneN">
              <label
                htmlFor="telephone"
                className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
              >
                {TextData.main.sign.labels.phoneN}
              </label>
              <input
                required
                type="number"
                className={`hideInputNumberArrows w-full border ${styles.telephone} rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 ring-offset-1`}
                id="telephone"
                name="telephone"
                placeholder={TextData.main.sign.placeholders.phoneN}
                value={user.telephone}
                onChange={(e) => isRequired(e)}
              />
            </div>
          </div>
          <div className="mt-1 text-sm text-red-600 pl-4 ml-4" >{errors.telephone}</div>
          <div className="flex flex-1 items-center flex-col w-full mt-5 joyride-password">
            <label
              htmlFor="password"
              className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
            >
              {TextData.main.sign.labels.password}
            </label>
            <input
              required
              type="password"
              className={`w-full border ${styles.password} rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200  ring-offset-1`}
              id="password"
              name="password"
              placeholder={TextData.main.sign.placeholders.password}
              value={user.password}
              onChange={(e) => isPassword(e)}
            />
            <div className="mt-1 text-sm text-red-600">{errors.password}</div>
          </div>
          <div className="flex flex-1 items-center flex-col w-full mt-5 joyride-confirm">
            <label
              htmlFor="confirm"
              className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
            >
              {TextData.main.sign.labels.confirm}
            </label>
            <input
              required
              type="password"
              className={`w-full border ${styles.confirm}  rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 ring-offset-1`}
              id="confirm"
              name="confirm"
              placeholder={TextData.main.sign.placeholders.confirm}
              value={user.confirm}
              onChange={(e) => isConfirmedPassword(e, user.password)}
            />
            <div className="mt-1 text-sm text-red-600">{errors.confirm}</div>
          </div>

          <button disabled={isLoadingGetUser || isLoadingSignup} className="joyride-signup w-full h-[42px] rounded-lg mt-[35px] text-white bg-greenTW flex items-center justify-center lg:duration-300 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-transform cursor-pointer" type="submit">
            {
              (!isLoadingSignup) ? TextData.main.sign.button.signup : (<Loader size="23px" color="white" border="3px" />)}
          </button>
          {signupErrors}
          {getUserErrors}
        </div > || (
            <div className="my-auto flex flex-col lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12 items-center justify-center">
              <h2 className="font-bold md:text-3xl text-xl mb-16 text-neutral-600">
                {TextData.forgotPassword.successTab.title}
              </h2>
              <EmailSentIcon />
              <p className="text-neutral-500 text-center mt-5">
                {TextData.forgotPassword.successTab.check}{" "}
                <span className="font-bold text-neutral-700 break-words">
                  {user.email}{" "}
                </span>
                boîte de réception pour activer votre compte.
              </p>
            </div>
          )}
        <div className="flex flex-col mt-10 lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12">
          <Link to="/auth/reset-password" className="text-grayTW hover:text-greenTW hover:underline decoration-greenTW" >{TextData.main.sign.links.forgotPassword}</Link>
          <Link to="/auth/Signin" className="text-grayTW hover:text-greenTW hover:underline decoration-greenTW">
            {TextData.main.sign.button.login}
          </Link>
        </div>
        <button type="button" className="absolute right-4 bottom-7"><AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" /></button>
      </form >
    </div >
  )
}
export default SignUp;