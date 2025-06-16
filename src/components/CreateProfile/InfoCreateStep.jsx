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
const InfoStep = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  const {formData, handleChangeFormData} = useContext(CreateProfileContext);
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [grades, setGrades] = useState([])
  const [metiers, setMetiers] = useState([])


  //langue
  const updateLangue = (e) => {
    // update form data languages.name
    let newLanguages = {...formData.langues};
    newLanguages[e.target.name] = e.target.checked;
    handleChangeFormData("langues", newLanguages);

    dispatch(
      profileActions.updateLangue({
        name: e.target.name,
        value: e.target.checked,
      })
    );
  };
  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for InfoStep
   */
  const joyrideSteps = [
    {
      target: '.joyride-about',
      content: 'Etape 2: Veuillez choisir votre poste actuel ainsi que le nombre d\'années d\'expérience et selectionner les langues vivantes que vous maitrisez ',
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
  const {doRequest: getRanksList} = useRequest({
    url: "/grade/getAllGrades",
    method: "get",
    onSuccess: (data) => {
      if (data?.message && data.message.length) {
        setGrades(data.message)
      }
    }
  })
  const {doRequest: getMetiersList} = useRequest({
    url: "/metier/getAllMetiers",
    method: "get",
    onSuccess: (data) => {
      if (data?.message && data.message.length) {
        setMetiers(data.message)
      }
    }
  })
  const gradeOptions = grades?.map((element) => ({
    value: element._id,
    label: profile.cvLanguage === 'fr' ? element.gradeName : element.gradeName_en || element.gradeName, // Fallback to French if English is missing
  }));

  const metierOptions = metiers?.map((element) => ({
    value: element._id,
    label: profile.cvLanguage === 'fr' ? element.metierName : element.metierName_en || element.metierName, // Fallback to French if English is missing
  }));
  useEffect(() => {
    getRanksList()
    getMetiersList()

  }, [])

  const handleGradeChange = (selectedOption) => {
    const selectedGrade = grades.find((element) => element._id === selectedOption.value);
    handleChangeFormData("grade", selectedGrade ?? null);
    dispatch(profileActions.updateGrade({ grade: selectedGrade ?? null }));
  };

  const handleMetierChange = (selectedOption) => {
    const selectedMetier = metiers.find((element) => element._id === selectedOption.value);
    handleChangeFormData("metier", selectedMetier ?? null);
    dispatch(profileActions.updateMetier({ metier: selectedMetier ?? null }));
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
              {TextData.profile.informations.title} {profile.cvLanguage}
            </h3>
          <button type="button" className="absolute right-5 "><AskBgIcon onClick={resetJoyride}
                                                                              className="w-8 h-8"/>
          </button>
        </div>
        {/*A propos moi */}
        <div className="bg-white px-6 pt-4 md:rounded-[35px] flex-1 w-full">

          {/*Poste actuelle */}
          <PosteFilter type="create"/>
          {/*added metier*/}
          <div className="flex flex-col my-4">
            <label className="text-start text-chicago-700 font-semibold pb-1 text-sm">Métier</label>
            <Select
              className="basic-single z-7 border border-neutral-300  rounded-md"
              classNamePrefix="select"
              placeholder={formData.metier?.metierName || "Choisir votre metier"}
              defaultValue={metierOptions.length > 0 ? "Choisir votre metier" : null}
              isSearchable={false}
              name="metier"
              onChange={handleMetierChange}
              options={metierOptions}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  backgroundColor: "white",
                  // borderColor: state.isFocused ? "#93a84f" : "#93a84f",
                  position: "relative",
                  zIndex: 4,
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected
                    ? "rgba(147, 168, 76, 0.7)"
                    : "white",
                  color: state.isSelected ? "white" : "black",
                  borderRadius: "6px",
                  "&:hover": {
                    backgroundColor: "rgba(147, 168, 76, 0.5)",
                  },
                }),
              }}
            />
          </div>
          {/*added grade*/}
          <div className="flex flex-col my-4">
            <label className="text-start text-chicago-700 font-semibold pb-1 text-sm">Grade</label>
            <Select
              className="basic-single z-0 border border-neutral-300  rounded-md"
              classNamePrefix="select"
              placeholder={formData.grade?.gradeName || "Choisir votre grade"}
              defaultValue={gradeOptions.length > 0 ? "Choisir votre grade" : null}
              isSearchable={false}
              name="color"
              onChange={handleGradeChange}
              options={gradeOptions}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  backgroundColor: "white",
                  // borderColor: state.isFocused ? "#93a84f" : "#93a84f",
                  position: "relative",
                  zIndex: 3,
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected
                    ? "rgba(147, 168, 76, 0.7)"
                    : "white",
                  color: state.isSelected ? "white" : "black",
                  borderRadius: "6px",
                  "&:hover": {
                    backgroundColor: "rgba(147, 168, 76, 0.5)",
                  },
                }),
              }}
            />
          </div>

        </div>
        {/*Langues */}
        {profile.langues ? (
          <div className="bg-white md:rounded-[35px] w-full">
            <fieldset>
              <legend className="text-start text-chicago-700 font-semibold pb-2 text-sm">
                {data.profile.placeholders.repertoireLangues}
              </legend>
            </fieldset>
            <div className="flex flex-row justify-around flex-wrap gap-x-2 gap-y-4">
              <div className="flex flex-row items-center gap-0.5 ">
                <input
                  className="form-check-input accent-lime-600 mr-1"
                  type="checkbox"
                  checked={formData.langues?.FR}
                  id="FR"
                  name="FR"
                  onChange={updateLangue}
                />
                <img
                  className="w-6 h-4"
                  alt={TextData.profile.flags.FR.alt}
                  src={TextData.profile.flags.FR.imageSrc}
                />
                <label className="form-check-label" htmlFor="FR">
                  {TextData.profile.flags.FR.fullName}{" "}
                </label>
              </div>
              <div className="flex flex-row items-center gap-0.5 ">
                <input
                  className="form-check-input accent-lime-600 mr-1"
                  type="checkbox"
                  checked={formData.langues?.EN}
                  id="EN"
                  name="EN"
                  onChange={updateLangue}
                />
                <img
                className="w-6 h-4"
                alt={TextData.profile.flags.EN.alt}
                src={TextData.profile.flags.EN.imageSrc}
              />
                <label className="form-check-label" htmlFor="EN">
                  {TextData.profile.flags.EN.fullName}{" "}
                </label>
              </div>
              <div className="flex flex-row items-center gap-0.5">
                <input
                  className="form-check-input accent-lime-600 mr-1"
                  type="checkbox"
                  checked={formData.langues?.ES}
                  id="ES"
                  name="ES"
                  onChange={updateLangue}
                />
                <img
                  className="w-6 h-4"
                  alt={TextData.profile.flags.ES.alt}
                  src={TextData.profile.flags.ES.imageSrc}
                />
                <label className="form-check-label" htmlFor="ES">
                  {TextData.profile.flags.ES.fullName}{" "}
                </label>
              </div>
              <div className="flex flex-row items-center gap-0.5">
                <input
                  className="form-check-input accent-lime-600 mr-1"
                  type="checkbox"
                  checked={formData.langues?.IT}
                  id="IT"
                  name="IT"
                  onChange={updateLangue}
                />
                <img
                  className="w-6 h-4"
                  alt={TextData.profile.flags.IT.alt}
                  src={TextData.profile.flags.IT.imageSrc}
                />
                <label className="form-check-label" htmlFor="IT">
                  {TextData.profile.flags.IT.fullName}{" "}
                </label>
              </div>
              <div className="flex flex-row items-center gap-0.5">
                <input
                  className="form-check-input accent-lime-600 mr-1"
                  type="checkbox"
                  checked={formData.langues?.DE}
                  id="DE"
                  name="DE"
                  onChange={updateLangue}
                />
                <img
                  className="w-6 h-4"
                  alt={TextData.profile.flags.DE.alt}
                  src={TextData.profile.flags.DE.imageSrc}
                />
                <label className="form-check-label" htmlFor="DE">
                  {TextData.profile.flags.DE.fullName}{" "}
                </label>
              </div>
            </div>
          </div>

        ) : (
          ""
        )}
      </div>
    </React.Fragment>
  );
};

export default InfoStep;
