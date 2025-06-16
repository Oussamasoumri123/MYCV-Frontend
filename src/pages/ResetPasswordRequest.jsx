import React, { useState, useEffect } from "react";
import SideFormBanner from "./../components/SideFormBanner/SideFormBanner";
import { ReactComponent as KeyIcon } from "./../assets/SVGs/key.svg";
import { ReactComponent as EmailSentIcon } from "./../assets/SVGs/emailSent.svg";
import axios from "../httpCommon";
import { Link } from "react-router-dom";
import Loader from "./../components/Loader/Loader";
import TextData from "./../static/fr.json";
import Joyride, { ACTIONS, EVENTS, STATUS } from 'react-joyride';
import { ReactComponent as AskIcon } from "./../assets/SVGs/help.svg";

const ResetPasswordRequest = () => {
  const [successRequest, setSuccessRequest] = useState(false);
  const [error, setError] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [isLoading, setIsLoading] = useState("");
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  /*
    TODO: Internal_server error show specific Error UI or Popup 
  */

  const handleSubmit = async (event) => {
    //regex exp for email to end with @teamwillgroup.com
    const emailRegex = new RegExp("^[a-zA-Z0-9_.+-]+@teamwillgroup\\.com$");
    event.preventDefault();
    if (emailValue) {
      try {
        if (!emailRegex.test(emailValue)) {
          setError(TextData.forgotPassword.errors.invalidEmail);
        } else {
          const data = {
            email: emailValue,
          };
          setIsLoading(true);
          const response = await axios.post(
            "/users/reset-password",
            data
          );
          if (response.status === 200 && response.data?.success === true) {
            setSuccessRequest(true);
            setError("");
          }
        }
      } catch (e) {
        if (e.response?.status === 404 && e.response?.data?.success === false) {
          setError(TextData.forgotPassword.errors.noAccountAssociated);
        }
        // Display Error UI
      }
    } else {
      setError(TextData.forgotPassword.errors.emailRequired);
    }
    setIsLoading(false);
  };
  /**
  * @Author Anas Zaghouani
  * @Description Joyride steps for the forgot password page ( User guide )
  */
  const joyrideSteps = [
    {
      target: '#forget',
      content: 'Etape 1: Veuillez entrer votre adresse mail, un mail de réinitialisation vous sera envoyé',
      disableBeacon: true
    },
  ];

  useEffect(() => {
    const joyrideShownRes = localStorage.getItem('joyrideShownRes');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownRes) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownRes', 'true');
    }
  }, []);


  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownRes', 'false');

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
    <div className="h-screen w-full overflow-hidden">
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

      <SideFormBanner />
      <form
        onSubmit={handleSubmit}
        className="relative ml-auto py-14 lg:py-16 min-h-screen bg-white flex flex-col justify-center items-center lg:w-1/2 w-full"
      >
        <Link
          className="absolute left-2.5 xl:-top-[55px] lg:-top-[35px] -top-[25px]"
          to="/"
        >
          <img
            className="xl:w-[200px] lg:w-[130px] w-[100px] [aspect-ratio:1]"
            src="https://res.cloudinary.com/dwmnu5403/image/upload/v1688379784/Teamwill/assets/logo-teamwill-couleur_ltppsw.svg"
            alt="MDB Logo"
            loading="lazy"
          />
        </Link>
        {(!successRequest && (
          <>
            <div className="mb-5 lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12 mt-auto">
              <div className="keyIcon mx-auto w-fit bg-[#93a84c32] rounded-full mb-3 p-5">
                <div className="flex items-center justify-center rounded-lg w-fit p-1.5 bg-greenTW">
                  <KeyIcon className="fill-white [aspect-ratio:1] w-[25px]" />
                </div>
              </div>

              <h2 className="mb-2 text-center text-3xl font-bold text-grayTW">
                {TextData.forgotPassword.title}
              </h2>
              <p className="text-neutral-400 mb-8">
                {TextData.forgotPassword.description}
              </p>
            </div>
            <div className="flex flex-col items-center lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12" id="forget">
              <label
                htmlFor="email"
                className="w-full text-neutral-500 relative left-0.5 bottom-1 text-[15px]"
              >
                {TextData.forgotPassword.label}
              </label>
              <input
                name="email"
                id="email"
                className="w-full border border-neutral-300 rounded-lg outline-none px-3 h-10 text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                placeholder={TextData.forgotPassword.placeholder}
                onInput={(e) => setEmailValue(e.target.value)}
              />
              <button
                disabled={isLoading}
                className="w-full h-[42px] rounded-lg mt-[35px] text-white bg-greenTW flex items-center justify-center lg:duration-300 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-transform cursor-pointer"
              >
                {(!isLoading && TextData.forgotPassword.btnSubmit) || (
                  <Loader size="23px" color="white" border="3px" />
                )}
              </button>
              <div
                style={{ visibility: error ? "visible" : "" }}
                className="invisible bg-red-100 text-red-500 flex items-center w-full mt-5 rounded-md px-3 space-x-2 h-10"
              >
                <i className="fa fa-times" aria-hidden="true"></i>
                <p>{error}</p>
              </div>
            </div>
          </>
        )) || (
            <div className="mt-auto flex flex-col lg:w-7/12 xl:w-7/12 md:w-6/12 sm:w-8/12 w-10/12 items-center justify-center">
              <h2 className="font-bold md:text-3xl text-xl mb-16 text-neutral-600">
                {TextData.forgotPassword.successTab.title}
              </h2>
              <EmailSentIcon />
              <p className="text-neutral-500 text-center mt-5">
                {TextData.forgotPassword.successTab.check}{" "}
                <span className="font-bold text-neutral-700 break-words">
                  {emailValue}{" "}
                </span>
                {TextData.forgotPassword.successTab.description}
              </p>
            </div>
          )}
        <div className="mt-auto font-semibold">
          <span className="text-neutral-600">
            {TextData.forgotPassword.backTo}{" "}
          </span>
          <Link
            className="redirectLink text-greenTW hover:underline"
            to="/auth/Signin"
          >
            {TextData.forgotPassword.login}
          </Link>
          <button type="button" className="absolute right-4 bottom-7">
            <AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" />
          </button>

        </div>
      </form>
    </div>
  );
};

export default ResetPasswordRequest;
