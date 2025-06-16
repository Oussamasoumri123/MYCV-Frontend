import React, {useContext} from "react";
import data from "../../static/fr.json";
import {useDispatch, useSelector} from "react-redux";
import {CreateProfileContext} from "../../pages/CreateProfileLayout";
import {profileActions} from "../../Redux/profileReducer";
import CompetenceSearch from "../competenceSearch";
import {useState} from "react";
import {useEffect} from "react";
import {getPostesByPosteName} from "../../Redux/posteByNameReducer";
import Joyride, {ACTIONS, EVENTS, STATUS} from 'react-joyride';
import {ReactComponent as AskBgIcon} from "./../../assets/SVGs/helpBg.svg";
import FormationsAccordion from "../FormationsAccordion";
import {useRequest} from "../../hooks/useRequest";


/**
 * @author Oussama EL BENNEY
 */
const SkillsStep = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  const {formData, handleChangeFormData} = useContext(CreateProfileContext);
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const [isFormationOpen, setIsFormationOpen] = useState(false);
  //eslint-disable-next-line
  const {value: postesByName, loading: loadingByName, error: errorByName} = useSelector((state) => state.posteByName);

  /**
   * @author Dorsaf Elhamedi
   * Récupération du poste à partir du nom de poste sélectionné.
   */

    // useEffect(() => {
    //   const posteName = profile.poste?.name;
    //   if (posteName !== "") {
    //     dispatch(getPostesByPosteName(posteName));
    //   }
    // }, [profile.poste?.name, dispatch]);

  const [competences, setCompetences] = useState([]);


  /**
   * @author Dorsaf Elhamedi
   * Création des listes contenant les noms des compétences et d'expertises associées à ce poste.
   */

  const {doRequest: fetchPosteByPosteID, errors} = useRequest({
    url: `http://localhost:443/api/poste/getPoste/${profile.poste}`,
    method: 'get',
    onSuccess: (data) => {
      if (data?.poste) setCompetences(data.poste?.competences || [])
    },
    onError: (error) => {
      console.error('Error while fetching postes:', error);
    },
  });
  useEffect(() => {
    if (profile.poste) fetchPosteByPosteID()
  }, []);


  //formations
  const addFormation = (e) => {
    e.preventDefault();
    const languageKey = profile.cvLanguage === "fr" ? "formations" : "formations_en";

    // Update formData
    formData[languageKey].push({type: "", libelle: ""});
    handleChangeFormData({...formData});

    // Dispatch action
    dispatch(
      profileActions.addFormation({
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

  const updateFormationsType = (e, index) => {
    const languageKey = profile.cvLanguage === "fr" ? "formations" : "formations_en";

    // Update formData
    formData[languageKey][index].type = e.target.value;
    handleChangeFormData({...formData});

    // Dispatch action
    dispatch(
      profileActions.updateFormationsType({
        index,
        value: e.target.value,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

  const updateFormationsInfo = (e, index) => {
    const languageKey = profile.cvLanguage === "fr" ? "formations" : "formations_en";

    // Update formData
    formData[languageKey][index].libelle = e.target.value;
    handleChangeFormData({...formData});

    // Dispatch action
    dispatch(
      profileActions.updateFormations({
        index,
        value: e.target.value,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

  const deleteFormation = (e, index) => {
    e.preventDefault();

    const languageKey = profile.cvLanguage === "fr" ? "formations" : "formations_en";

    // Update formData
    formData[languageKey].splice(index, 1);
    handleChangeFormData({...formData});

    // Dispatch action
    dispatch(
      profileActions.deleteFormation({
        index,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };
  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for SkillsStep
   */
  const joyrideSteps = [
    {
      target: '.joyride-skills',
      content: 'Etape 3: Veuillez selectionner vos 3 plus récentes formations ainsi que 4 compétences principales ',
      disableBeacon: true
    },


  ]
  useEffect(() => {
    const joyrideShownSkills = localStorage.getItem('joyrideShownSkills');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownSkills) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownSkills', 'true');
    }
  }, []);


  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownSkills', 'false');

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

      {/*Formations */}
      <div className="joyride-skills relative w-10/12">
        <div className="flex items-center justify-center my-2 w-full gap-4">
          <h3 className="font-bold md:text-lg text-lg">
            {data.profile.sections.formationAndCompetences}
          </h3>
          <button type="button" className=""><AskBgIcon onClick={resetJoyride}
                                                        className="w-8 h-8"/>
          </button>
        </div>
        {/*<button type="button" className="absolute -right-2 -top-2"><AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" /></button>*/}
        <div className={`rounded-lg w-full bg-[#EFF1E9]/50 border-2 border-[#CED6B1] pb-2 my-2`}>
          <button
            onClick={() => setIsAccordionOpen(!isAccordionOpen)}
            className={`w-full flex  items-center justify-between gap-x-4 px-4 pt-4 pb-2 text-left text-sm font-medium hover:bg-opacity-90 focus:outline-none rounded-t-lg ${isAccordionOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
          >
            <div className="flex items-center gap-x-2 ml-4">
              <svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black" strokeWidth="1.8"
                      strokeLinecap="round"/>
                <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black" strokeWidth="1.8"
                      strokeLinecap="round"/>
              </svg>
              <span className="font-semibold text-lg">{data.profile.sections.formations.titleMin}</span>
            </div>
            <div className="flex ">
              {
                formData[profile.cvLanguage === "fr" ? "formations" : "formations_en"].length < 3 ? (
                  <button
                    onClick={(e) => {
                      if (isAccordionOpen) e.stopPropagation(); // Prevent the event from bubbling up to the parent button
                      addFormation(e);
                    }}
                    type="button"
                    className="bg-white border-2 border-[#93A84C] font-bold py-2 px-2.5 rounded "
                  >
                    <svg className={`w-4 h-4`} viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M7.19922 10.0612V6.31116H10.9375V3.81116H7.19922V0.0611572H4.70703V3.81116H0.96875V6.31116H4.70703V10.0612H7.19922Z"
                        fill="#93A84C"/>
                    </svg>
                  </button>
                ) : (
                  ""
                )}
            </div>
          </button>
          {isAccordionOpen && (
            <div className={`px-4 text-gray-700 rounded-b-lg gap-2`}>
              {formData[profile.cvLanguage === "fr" ? "formations" : "formations_en"].map((formation, index) => {
                return (
                  <div key={formation.id} id={index}>
                    <FormationsAccordion formation={formation}
                                         formationsLength={formData[profile.cvLanguage === "fr" ? "formations" : "formations_en"].length}
                                         index={index}
                                         updateFormationsInfo={updateFormationsInfo}
                                         updateFormationsType={updateFormationsType} deleteFormation={deleteFormation}
                                         type={"create"}/>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        {/*Compétences */}
        <CompetenceSearch competences={competences} type="create"/>
      </div>
    </React.Fragment>
  );
};

export default SkillsStep;
