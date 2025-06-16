import React, {useContext} from "react";
import TextData from "../../static/fr.json";
import data from "../../static/fr.json";
import {useDispatch, useSelector} from "react-redux";
import {CreateProfileContext} from "../../pages/CreateProfileLayout";
import {profileActions} from "../../Redux/profileReducer";
import {useState} from "react";
import {useEffect} from "react";
import PosteFilter from "../posteFilter";
import Joyride, {ACTIONS, EVENTS, STATUS} from 'react-joyride';
import {ReactComponent as AskIcon} from "./../../assets/SVGs/help.svg";
import {ReactComponent as AskBgIcon} from "./../../assets/SVGs/helpBg.svg";
import Select from "react-select";
import {useRequest} from "../../hooks/useRequest";

/**
 * @author Oussama EL BENNEY
 */
const SelectLanguageStep = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  const {formData, handleChangeFormData} = useContext(CreateProfileContext);
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [cvLanguage, setCvLanguage] = useState(profile?.cvLanguage || 'fr');


  //langue
  const updateCvLangue = (e) => {
    const selectedLanguage = e.target.name; // Get the selected language
    dispatch(profileActions.updateCvLanguage({ value: selectedLanguage })); // Dispatch the update action
  };
  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for InfoStep
   */
  const joyrideSteps = [
    {
      target: '.joyride-about',
      content: 'Etape 0: Veullez choisir la langue du CV',
      disableBeacon: true,
      placement: 'right'
    },

  ];
  useEffect(() => {
    const joyrideShownInfo = localStorage.getItem('joyrideShownInfo');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownInfo) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownInfo', 'true');
    }
  }, []);

  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownInfo', 'false');

    // Set joyrideRun state to true to trigger joyride on the next render
    setStepIndex(0);
    setJoyrideRun(true);
  };
  const handleJoyrideCallback = (data) => {
    const {action, type, status, index} = data;
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {

      // Update state to advance the tour

      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));

    } else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {

      // Need to set our running state to false, so we can restart if we click start again.

      setJoyrideRun(false);
      setStepIndex(0);

    }

  };

  return (
    <React.Fragment>
      <Joyride
        key={`joyride_${joyrideRun}`}
        steps={joyrideSteps}
        run={joyrideRun}
        continuous
        locale={{back: "Précédent", close: "Fermer", last: "Terminer", next: "Suivant", skip: "Passer"}}
        hideCloseButton
        showSkipButton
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
      <div className="joyride-about relative w-10/12">
        <div className="flex items-center justify-center my-2 w-full gap-4">
            <h3 className="font-bold md:text-lg text-lg">
              {TextData.profile.selectLanguage.title}
            </h3>
          <button type="button" className="absolute right-5 "><AskBgIcon onClick={resetJoyride} className="w-8 h-8"/></button>
        </div>
        <div className="bg-white px-6 pt-4 md:rounded-[35px] flex-1 w-full">
          {/* Language Selector */}
          <div className="flex flex-col my-4">
            {/*<label className="text-start text-chicago-700 font-semibold pb-1 text-sm">Language</label>*/}
            <div className="flex flex-row items-center justify-center gap-4">
              {/* French Option */}
              <div
                  onClick={() => { setCvLanguage('fr')
                    dispatch(profileActions.updateCvLanguage({ value: 'fr' }));
                  }}
                  className={`flex flex-col items-center justify-center h-60 w-60 p-4 border-2 rounded-lg cursor-pointer ${
                      cvLanguage === 'fr' ? 'border-purple-500' : 'border-gray-300'
                  } ${cvLanguage === 'fr' ? 'bg-purple-50' : 'bg-white'}`}
              >
                <img src='/france1.png' className='h-32 w-32 mb-2' alt='france flag' />
                <span className="font-medium">Français</span>
              </div>
              {/* English Option */}
              <div
                  onClick={() => { setCvLanguage('eng')
                    dispatch(profileActions.updateCvLanguage({ value: 'eng' }));
                  }}
                  className={`flex flex-col items-center justify-center h-60 w-60 p-4 border-2 rounded-lg cursor-pointer ${
                      cvLanguage === 'eng' ? 'border-purple-500' : 'border-gray-300'
                  } ${cvLanguage === 'eng' ? 'bg-purple-50' : 'bg-white'}`}
              >
                <img src='/united-states.png' className='w-32 h-32 mb-2' alt='USA flag' />
                <span className="font-medium">English</span>
              </div>
            </div>
          </div>
          </div>
      </div>
    </React.Fragment>
  );
};

export default SelectLanguageStep;
