import React, {createContext, useContext, useEffect, useState} from "react";
import TextData from "../../static/fr.json";
import {useDispatch, useSelector} from "react-redux";
import {CreateProfileContext} from "../../pages/CreateProfileLayout";
import {profileActions} from "../../Redux/profileReducer";
import "./CreateProfile.css";
import {ReactComponent as TrashIcon} from "./../../assets/SVGs/trash.svg";
import Joyride, {ACTIONS, EVENTS, STATUS} from 'react-joyride';
import {ReactComponent as AskIcon} from "./../../assets/SVGs/help.svg";
import data from "../../static/fr.json";
import {ReactComponent as AskBgIcon} from "./../../assets/SVGs/helpBg.svg";
import ExperienceAccordion from "../ExperienceAccordion";
import ProjectAccordion from "../ProjectAccordion";


/**
 * @author Oussama EL BENNEY
 */
const ProjectsStep = () => {
  const dispatch = useDispatch();
  const auth = useSelector((state) => state.auth);
  const profile = useSelector((state) => state.profil);
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const {formData, handleChangeFormData} = useContext(CreateProfileContext);
  const [test, setTest] = useState(false);


  /**
   * @author Dorsaf ELHAMEDI
   * * Vérification des champs obligatoires
   */

  const invalidFields = [];

  // Vérifiaction des champs de l'expererience Significative
  const expSignificativesKey = profile.cvLanguage === "fr" ? profile.expSignificatives : profile.expSignificatives_en;
  const isAllValid = expSignificativesKey.every((exp) => {
    const isEmployeurValid = exp.employeur.trim() !== "";
    const isExpFromperiodeValid = exp.expperiode.from && new Date(exp.expperiode.from) != "Invalid Date";
    const isExpToperiodeValid = exp.expperiode.to && (exp.expperiode.to == "current" || new Date(exp.expperiode.to) != "Invalid Date");
    const isExpposteValid = exp.expposte.trim() !== "";
    const isProjetsValid = Array.isArray(exp.projets) && exp.projets.length > 0;

    if (!isEmployeurValid) {
      invalidFields.push("Le champs Employeur est obligatoire");
    }

    if (!isExpFromperiodeValid) {
      invalidFields.push("La date début de l'expérience est obligatoire");
    }
    if (!isExpToperiodeValid) {
      invalidFields.push("La date fin de l'expérience est obligatoire");

    }
    if (!isExpposteValid) {
      invalidFields.push("Le champs poste est obligatoire");
    }

    if (!isProjetsValid) {
      invalidFields.push("Le projet est obligatoire");
    }

    // Check the projects' attributes
    const areProjetAttributesValid = exp.projets.every((projet) => {
      const isClientValid = projet.client.trim() !== "";
      const isPjtFromperiodeValid = projet.pjtperiode.from && new Date(projet.pjtperiode.from) != "Invalid Date";
      const isPjtToperiodeValid = projet.pjtperiode.to && (projet.pjtperiode.to == "current" || new Date(projet.pjtperiode.to) != "Invalid Date");
      const isContexteValid = projet.contexte.trim() !== "";
      const areTachesValid = Array.isArray(projet.taches) && projet.taches.length > 0;
      const areTachesNotEmpty = projet.taches.every((tache) => tache.trim() !== "");

      if (!isClientValid) {
        invalidFields.push("Le client du projet est obligatoire");
      }

      if (!isPjtFromperiodeValid) {
        invalidFields.push("La date début du projet est obligatoire");
      }
      if (!isPjtToperiodeValid) {
        invalidFields.push("La date fin du projet est obligatoire");
      }

      if (!isContexteValid) {
        invalidFields.push("Le contexte du projet est obligatoire");
      }

      if (!areTachesValid || !areTachesNotEmpty) {
        invalidFields.push("Les tâches du projet sont obligatoires");
      }

      return isClientValid && isPjtToperiodeValid && isPjtFromperiodeValid && isContexteValid && areTachesValid && areTachesNotEmpty;
    });

    return invalidFields.length === 0 && areProjetAttributesValid;
  });


  /**
   * @author Dorsaf ELHAMEDI
   *Vérification s'il y a une valeur dans le champ :
   * si vide, alors borderColor = rouge, sinon, borderColor = vert.
   */
  const handleChangeAttribute = (e, elementId, index) => {

    index++
    const id = elementId + index
    const element = document.getElementById(id);
    if (e.target.value.trim() !== "") {
      element.style.borderColor = "green";
    } else {
      element.style.borderColor = "red";
      setTest(true)

    }

  };

  //Experience Sigbificatives
  const addExpSig = (e) => {
    e.preventDefault();
    setTest(true);

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField].push({
      employeur: "",
      expposte: "",
      expperiode: {
        from: "",
        to: "",
      },
      projets: [
        {
          client: "",
          contexte: "",
          pjtperiode: {
            from: "",
            to: "",
          },
          taches: [""],
        },
      ],
    });

    handleChangeFormData(formData);
    dispatch(profileActions.addExpSig());
  };

  const updateDateExpSig = (index, name, value) => {
    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][index].expperiode[name] = value;
    handleChangeFormData(formData);
    dispatch(profileActions.updateDateExpSignificative({ index, name, value }));
  };

  const updateExpSig = (index, name, value) => {
    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][index][name] = value;
    handleChangeFormData(formData);
    dispatch(profileActions.updateExpSignificative({ index, name, value }));
  };

  const deleteExpSig = (e, index) => {
    e.preventDefault();
    setTest(false);

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField].splice(index, 1);
    handleChangeFormData(formData);
    dispatch(profileActions.deleteExpSig({ index }));
  };

  const addProjet = (e, index) => {
    e.preventDefault();

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][index].projets.push({
      client: "",
      contexte: "",
      pjtperiode: {
        from: "",
        to: "",
      },
      taches: [""],
    });

    handleChangeFormData(formData);
    dispatch(profileActions.addProjet({ index }));
  };

  const updateDateProjet = (exp, index, name, value) => {
    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets[index].pjtperiode[name] = value;
    handleChangeFormData(formData);
    dispatch(profileActions.updateDateProjet({ exp, index, name, value }));
  };

  const updateProjet = (exp, index, name, value) => {
    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets[index][name] = value;
    handleChangeFormData(formData);
    dispatch(profileActions.updateProjet({ exp, index, name, value }));
  };

  const deleteProjet = (e, exp, index) => {
    e.preventDefault();

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets.splice(index, 1);
    handleChangeFormData(formData);
    dispatch(profileActions.deleteProjet({ exp, index }));
  };

  const addTache = (e, exp, prj) => {
    e.preventDefault();

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets[prj].taches.push("");
    handleChangeFormData(formData);
    dispatch(profileActions.addTache({ exp, prj }));
  };

  const updateTache = (exp, prj, index, value) => {
    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets[prj].taches[index] = value;
    handleChangeFormData(formData);
    dispatch(profileActions.updateTache({ exp, prj, index, value }));
  };

  const deleteTache = (e, exp, prj, index) => {
    e.preventDefault();

    const targetField = profile.cvLanguage === "fr" ? "expSignificatives" : "expSignificatives_en";

    formData[targetField][exp].projets[prj].taches.splice(index, 1);
    handleChangeFormData(formData);
    dispatch(profileActions.deleteTache({ exp, prj, index }));
  };

  /* Optional Javascript to close the radio button version by clicking it again */
  var myRadios = document.getElementsByName("tabs2");
  var setCheck;
  var x = 0;
  for (x = 0; x < myRadios.length; x++) {
    myRadios[x].onclick = function () {
      if (setCheck != this) {
        setCheck = this;
      } else {
        this.checked = false;
        setCheck = null;
      }
    };
  }
  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for ProjectStep
   */
  const joyrideSteps = [
    {
      target: '.joyride-experience',
      content: 'Etape 5: Veuillez saisir vos expériences significatives',
      disableBeacon: true
    }
  ]
  useEffect(() => {
    const joyrideShownProject = localStorage.getItem('joyrideShownProject');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownProject) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownProject', 'true');
    }
  }, []);

  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownProject', 'false');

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

      {/*Expériences Significatives */}
      <div className="bg-white mb-auto mt-5 md:rounded w-full">
        <fieldset>

          <div className="flex items-center justify-center my-2 w-full gap-4">
            <h3 className="font-bold md:text-lg text-lg">
              {" "}
              {TextData.profile.expSignificatives.section.title}
            </h3>
            <button type="button" className=""><AskBgIcon onClick={resetJoyride}
                                                          className="w-8 h-8"/>
            </button>
          </div>
          {(
            formData.cvLanguage === 'fr'
              ? formData.expSignificatives.length < 1
              : formData.expSignificatives_en.length < 1
          ) && (
            <button
              onClick={addExpSig}
              type="button"
              className="bg-greenTW hover:bg-greenTW text-white font-semibold py-1 px-3 rounded mb-3 ml-2"
            >
              {
                TextData.profile.expSignificatives.section.buttons.addExpertise
                  .label
              }
            </button>
          )}
            {(formData.cvLanguage === "fr" ? formData.expSignificatives : formData.expSignificatives_en).map((exp, index) => {
            return (
              <div key={index}>
                <div className="row mb-2 joyride-experience relative ">
                  {/*<button type="button" className="absolute -bottom-3 -right-8"><AskIcon onClick={resetJoyride}*/}
                  {/*                                                                       className="fill-greenTW [aspect-ratio:1] w-[35px]"/>*/}
                  {/*</button>*/}
                  <ExperienceAccordion index={index} expSignificativesLength={ formData.cvLanguage === 'fr'
                    ? formData.expSignificatives.length : formData.expSignificatives_en.length } addExpSig={addExpSig} deleteExpSig={deleteExpSig}>
                    
                      <div className="overflow-hidden  leading-normal">
                        <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                          <div className="flex flex-col gap-2  mb-3">
                            <label htmlFor={`employeur${index + 1}`} className="form-label">
                              {
                                TextData.profile.expSignificatives.section
                                  .employeurLabel
                              }
                              <span className="text-red-500">{
                                TextData.profile.expSignificatives.section
                                  .etoile
                              }</span>
                            </label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                              id={`employeur${index + 1}`}
                              name="employeur"
                              // placeholder={TextData.profile.placeholders.NomEmployeur}
                              value={exp.employeur}
                              onChange={(e) => {
                                handleChangeAttribute(e, "employeur", index)
                                updateExpSig(
                                  index,
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              }
                            />
                          </div>
                          <div className="flex flex-col gap-2  mb-3">
                            <label htmlFor={`expposte${index + 1}`} className="form-label">
                              {
                                TextData.profile.expSignificatives.section
                                  .posteLabel
                              } <span className="text-red-500">{
                              TextData.profile.expSignificatives.section
                                .etoile
                            }</span>
                            </label>
                            <input
                              type="text"
                              className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                              id={`expposte${index + 1}`}
                              name="expposte"
                              // placeholder={TextData.profile.placeholders.posteOccupee}
                              value={exp.expposte}
                              onChange={(e) => {
                                handleChangeAttribute(e, "expposte", index);
                                updateExpSig(
                                  index,
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              }
                            />
                          </div>
                          <div className="flex flex-col gap-2  mb-3">
                            <label htmlFor={`fromDate${index + 1}`} className="form-label">
                              {
                                TextData.profile.expSignificatives.section
                                  .fromDateLabel
                              } <span className="text-red-500">{
                              TextData.profile.expSignificatives.section
                                .etoile
                            }</span>
                            </label>


                            {/* * @author Dorsaf ELHAMEDI
                                    Utilisation d'une input de type date à la place de DatePicker
                             */}


                            <input
                              type="date"
                              className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                              value={exp.expperiode.from && (new Date(exp.expperiode.from) != "Invalid Date") ? exp.expperiode.from.toISOString().split('T')[0] : ''}
                              id={`fromDate${index + 1}`}
                              onChange={(e) => {
                                handleChangeAttribute(e, "fromDate", index);
                                updateDateExpSig(index, "from", new Date(e.target.value))
                              }}
                            />

                          </div>
                          <div className="flex flex-col gap-2  mb-3">
                            <label htmlFor={`endDate${index + 1}`} className="form-label">
                              {
                                TextData.profile.expSignificatives.section
                                  .endDateLabel
                              } <span className="text-red-500">{
                              TextData.profile.expSignificatives.section
                                .etoile
                            }</span>
                            </label>


                            {/* * @author Dorsaf ELHAMEDI
                                    Utilisation d'une input de type date à la place de DatePicker
                             */}

                            {/* * @author Oussama El Benney
                                   Add checkbox for experiences currently in progress
                             */}
                            {exp.expperiode.to === "current" ?
                              <div className="bg-gray-100 p-2 font-semibold rounded-md ">
                                {TextData.profile.expSignificatives.section.endDateCurrent}
                              </div> :
                              <input
                                type="date"
                                className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                value={exp.expperiode.to && (new Date(exp.expperiode.to) != "Invalid Date") ? exp.expperiode.to.toISOString().split('T')[0] : ''}
                                id={`endDate${index + 1}`}
                                onChange={(e) => {
                                  handleChangeAttribute(e, "endDate", index);
                                  updateDateExpSig(index, "to", new Date(e.target.value))
                                }}
                              />
                            }
                            <fieldset>
                              <legend className="sr-only">Checkboxes</legend>
                              <label htmlFor={`endDateExpCurrent${index + 1}`}
                                     className="flex cursor-pointer items-start gap-2 hover:bg-gray-100 rounded-md px-2 ">
                                <div className="flex items-center">
                                  &#8203;
                                  <input type="checkbox"
                                         className="h-5 w-5 rounded border-gray-300 accent-greenTW  checked:appearance-auto bg-white "
                                         id={`endDateExpCurrent${index + 1}`}
                                         onChange={(e) => {
                                           if (e.target.checked) {
                                             updateDateExpSig(index, "to", "current");
                                           } else {
                                             updateDateExpSig(index, "to", new Date());
                                           }
                                         }}
                                         checked={exp.expperiode.to === "current" ? true : false}
                                  />
                                </div>
                                <div>
                                  <p
                                    className="font-semibold text-gray-900"> {TextData.profile.expSignificatives.section.endDateCurrent} </p>
                                </div>
                              </label>
                            </fieldset>
                          </div>
                        </div>
                        {exp.projets.map((projet, i) => {
                          return (
                            <div key={i} className=" mx-4 ">
                              <ProjectAccordion index={index} i={i}  projectsLength={exp.projets.length} addProjet={addProjet} deleteProjet={deleteProjet}>
                              <div className="bg-white mb-4 md:rounded-lg tab w-full overflow-auto group">
                                <div className=" overflow-hidden  leading-normal">
                                  <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                                    <div className="flex flex-col gap-2  mb-3">
                                      <label
                                        htmlFor={`client${index + 1}`}
                                        className="form-label"
                                      >
                                        {
                                          TextData.profile.expSignificatives
                                            .section.clientLabel
                                        }
                                        <span className="text-red-500">{
                                          TextData.profile.expSignificatives.section
                                            .etoile
                                        }</span>
                                      </label>
                                      <input
                                        type="text"
                                        className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                        id={`client${index + 1}`}
                                        name="client"
                                        // placeholder={TextData.profile.placeholders.NomClient}
                                        value={projet.client}
                                        onChange={(e) => {

                                          handleChangeAttribute(e, "client", index);
                                          updateProjet(
                                            index,
                                            i,
                                            e.target.name,
                                            e.target.value
                                          )
                                        }}
                                      />
                                    </div>
                                    <div className="flex flex-col gap-2  mb-3">
                                      <label
                                        htmlFor={`contexte${index + 1}`}
                                        className="form-label"
                                      >
                                        {
                                          TextData.profile.expSignificatives
                                            .section.contexteLabel
                                        } <span className="text-red-500">{
                                        TextData.profile.expSignificatives.section
                                          .etoile
                                      }</span>
                                      </label>
                                      <input
                                        type="text"
                                        className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                        id={`contexte${index + 1}`}
                                        name="contexte"
                                        // placeholder={TextData.profile.placeholders.contexte}
                                        value={projet.contexte}
                                        onChange={(e) => {
                                          handleChangeAttribute(e, "contexte", index);
                                          updateProjet(
                                            index,
                                            i,
                                            e.target.name,
                                            e.target.value
                                          )
                                        }}
                                      />
                                    </div>
                                    <div className="flex flex-col gap-2  mb-3">
                                      <label
                                        htmlFor={`fromDatePjt${index + 1}`}
                                        className="form-label"
                                      >
                                        {
                                          TextData.profile.expSignificatives
                                            .section.fromDateLabel
                                        } <span className="text-red-500">{
                                        TextData.profile.expSignificatives.section
                                          .etoile
                                      }</span>
                                      </label>

                                      {/* * @author Dorsaf ELHAMEDI
                                              Utilisation d'une input de type date à la place de DatePicker
                                      */}

                                      <input
                                        type="date"
                                        className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                        value={projet.pjtperiode.from && (new Date(projet.pjtperiode.from) != "Invalid Date") ? projet.pjtperiode.from.toISOString().split('T')[0] : ''}
                                        id={`fromDatePjt${index + 1}`}
                                        onChange={(e) => {
                                          handleChangeAttribute(e, "fromDatePjt", index);
                                          updateDateProjet(index, i, "from", new Date(e.target.value))
                                        }}
                                      />

                                    </div>
                                    <div className="flex flex-col gap-2  mb-3">
                                      <label
                                        htmlFor={`endDatePjt${index + 1}`}
                                        className="form-label"
                                      >
                                        {
                                          TextData.profile.expSignificatives
                                            .section.endDateLabel
                                        } <span className="text-red-500">{
                                        TextData.profile.expSignificatives.section
                                          .etoile
                                      }</span>
                                      </label>

                                      {/* * @author Dorsaf ELHAMEDI
                                              Utilisation d'une input de type date à la place de DatePicker
                                        */}

                                      {/* * @author Oussama El Benney
                                   Add checkbox for projects currently in progress
                             */}
                                      {projet.pjtperiode.to === "current" ?
                                        <div className="bg-gray-100 p-2 font-semibold rounded-md ">
                                          {TextData.profile.expSignificatives.section.endDateCurrent}
                                        </div> :
                                        <input
                                          type="date"
                                          className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                          value={projet.pjtperiode.to && (new Date(projet.pjtperiode.to) != "Invalid Date") ? projet.pjtperiode.to.toISOString().split('T')[0] : ''}
                                          id={`endDatePjt${index + 1}`}
                                          onChange={(e) => {
                                            handleChangeAttribute(e, "endDatePjt", index);
                                            updateDateProjet(index, i, "to", new Date(e.target.value))
                                          }}
                                        />}
                                      <fieldset>
                                        <legend className="sr-only">Checkboxes</legend>
                                        <label htmlFor={`endDatePjtCurrent${index + 1}`}
                                               className="flex cursor-pointer items-start gap-2 hover:bg-gray-100 rounded-md px-2 ">
                                          <div className="flex items-center">
                                            &#8203;
                                            <input type="checkbox"
                                                   className="h-5 w-5 rounded border-gray-300 accent-greenTW  checked:appearance-auto bg-white "
                                                   id={`endDatePjtCurrent${index + 1}`}
                                                   onChange={(e) => {
                                                     if (e.target.checked) {
                                                       updateDateProjet(index, i, "to", "current");
                                                     } else {
                                                       updateDateProjet(index, i, "to", new Date());
                                                     }
                                                   }}
                                                   checked={projet.pjtperiode.to === "current" ? true : false}
                                            />
                                          </div>
                                          <div>
                                            <p
                                              className="font-semibold text-gray-900"> {TextData.profile.expSignificatives.section.endDateCurrent} </p>
                                          </div>
                                        </label>
                                      </fieldset>

                                    </div>
                                  </div>
                                  <div className="flex  flex-col justify-between md:gap-x-2 gap-y-1 ">
                                    {projet.taches.map((tache, j) => {
                                      return (
                                        <div
                                          className=" flex flex-col px-4 pb-4 w-full"
                                          key={j}
                                        >
                                          <div className="pb-1 text-left text-chicago-600">
                                            {TextData.profile
                                                .expSignificatives.section
                                                .tacheLabel + " N° " +
                                              (j + 1)} {" "}
                                            <span className="text-red-500">{
                                              TextData.profile.expSignificatives.section
                                                .etoile
                                            }</span>

                                          </div>
                                          <div className="flex flex-row gap-x-2">
                                            <textarea
                                              className="w-full  border-2 border-chicago-100 rounded-md px-2 py-1  outline-none text-neutral-700 duration-200  ring-offset-1"
                                              aria-label="With textarea"
                                              name="tache"
                                              id={`tache${index + 1}`}
                                              value={tache}
                                              onChange={(e) => {
                                                handleChangeAttribute(e, "tache", index);
                                                updateTache(
                                                  index,
                                                  i,
                                                  j,
                                                  e.target.value
                                                )
                                              }}
                                            ></textarea>
                                            <div className="flex flex-row justify-between gap-1 self-start">
                                              {projet.taches.length > 1 ? (
                                                <button
                                                  id="supptache"
                                                  onClick={(e) =>
                                                    deleteTache(e, index, i, j)
                                                  }
                                                  type="button"
                                                  className="bg-white border-2 border-[#FF0000]/50 py-1 px-2 rounded"
                                                >
                                                  <svg className={`w-4 h-6`} viewBox="0 0 12 16" fill="none"
                                                       xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                      d="M0.969401 13.8333C0.969401 14.75 1.71706 15.5 2.63086 15.5H9.27669C10.1905 15.5 10.9382 14.75 10.9382 13.8333V3.83333H0.969401V13.8333ZM11.7689 1.33333H8.86133L8.0306 0.5H3.87695L3.04622 1.33333H0.138672V3H11.7689V1.33333Z"
                                                      fill="#FF0000" fill-opacity="0.5"/>
                                                  </svg>

                                                </button>
                                              ) : (
                                                ""
                                              )}
                                              {j ===
                                              projet.taches.length - 1 ? (
                                                <button
                                                  onClick={(e) => {
                                                    addTache(e, index, i);
                                                  }}
                                                  type="button"
                                                  id="addtache"
                                                  className="bg-white border-2 border-[#93A84C] font-bold py-2 px-2.5 rounded "
                                                >
                                                  <svg className={`w-4 h-4`} viewBox="0 0 11 11" fill="none"
                                                       xmlns="http://www.w3.org/2000/svg">
                                                    <path
                                                      d="M7.19922 10.0612V6.31116H10.9375V3.81116H7.19922V0.0611572H4.70703V3.81116H0.96875V6.31116H4.70703V10.0612H7.19922Z"
                                                      fill="#93A84C"/>
                                                  </svg>
                                                </button>
                                              ) : (
                                                ""
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              </div>
                              </ProjectAccordion>
                            </div>
                          );
                        })}
                    </div>
                  </ExperienceAccordion>
                </div>
              </div>
            );
          })}

        </fieldset>
      </div>

      {test === true ? (
          isAllValid ? (
            <div className="text-green-500">Tous les champs sont valides.</div>
          ) : (
            <div className="text-red-500">* Champs obligatoires - Veuillez remplir tous les champs. </div>
          )
        )
        : null
      }

    </React.Fragment>
  );
};

export default ProjectsStep;