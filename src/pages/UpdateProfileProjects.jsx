import React, { useState } from "react";
import TextData from "../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../Redux/profileReducer";
import { useNavigate } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import Loader from "../components/Loader/Loader";
import { ReactComponent as EditIcon } from "./../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../assets/SVGs/check.svg"
import data from "../static/fr.json";
import DatePicker from "react-datepicker";
import ExperienceAccordion from "../components/ExperienceAccordion";
import ProjectAccordion from "../components/ProjectAccordion";
import Sidebar from "../components/SideBar";
import FooterBase from "../components/FooterBase";
/**
 * @author Oussama EL BENNEY
 */
const UpdateProfileProjects = (onIndexChange) => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  const [test, setTest] = useState(false);
  const [eventType, setEventType] = useState("editing");
  const [isValid, setIsValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState("");

  const { doRequest: UpdateProfileRequest, errors: UpdateProfileErrors, isLoading } = useRequest({
    url: "/profil/update",
    method: "put",
    onSuccess: (data) => {
      history("/Profil");
    }
  })
  const handleSave = async (event) => {
    event.preventDefault()
    if (isAllValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile);
      setEventType("disabled");
    }
  };

  /**
   * @author Dorsaf ELHAMEDI
   * Vérification des champs obligatoires
   */
  const invalidFields = [];
  // Vérifiaction des champs de l'expererience Significative
    const expSignificativesKey = profile.cvLanguage === "fr" ? profile.expSignificatives : profile.expSignificatives_en;
    const isAllValid = expSignificativesKey.every((exp) => {
    const isEmployeurValid = exp.employeur.trim() !== "";
    const isExpFromperiodeValid = exp.expperiode.from && new Date(exp.expperiode.from) != "Invalid Date";
    const isExpToperiodeValid = exp.expperiode.to && (exp.expperiode.to === "current" || new Date(exp.expperiode.to) != "Invalid Date");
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
      const isPjtToperiodeValid = projet.pjtperiode.to && (projet.pjtperiode.to === "current" || new Date(projet.pjtperiode.to) != "Invalid Date");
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
    dispatch(profileActions.addExpSig());
  };

  const updateDateExpSig = (index, name, value) => {
    dispatch(profileActions.updateDateExpSignificative({ index, name, value }));
  };

  const updateExpSig = (index, name, value) => {
    dispatch(profileActions.updateExpSignificative({ index, name, value }));
  };

  const deleteExpSig = (e, index) => {
    e.preventDefault();
    dispatch(profileActions.deleteExpSig({ index }));
  };
  const addProjet = (e, index) => {
    e.preventDefault();
    dispatch(profileActions.addProjet({ index }));
  };

  const updateDateProjet = (exp, index, name, value) => {
    dispatch(profileActions.updateDateProjet({ exp, index, name, value }));
  };

  const updateProjet = (exp, index, name, value) => {
    dispatch(profileActions.updateProjet({ exp, index, name, value }));
  };

  const deleteProjet = (e, exp, index) => {
    e.preventDefault();
    dispatch(profileActions.deleteProjet({ exp, index }));
  };

  const deleteTache = (e, exp, prj, index) => {
    e.preventDefault();
    dispatch(profileActions.deleteTache({ exp, prj, index }));
  };
  const addTache = (e, exp, prj) => {
    e.preventDefault();
    dispatch(profileActions.addTache({ exp, prj }));
  };

  const updateTache = (exp, prj, index, value) => {
    dispatch(profileActions.updateTache({ exp, prj, index, value }));
  };
  /* Optional Javascript to close the radio button version by clicking it again */
  var myRadios = document.getElementsByName("tabs2");
  let setCheck;
  myRadios.forEach(function (radio) {
    radio.onClick = function () {
      if (setCheck !== radio) {
        setCheck = radio;
      }
      else {
        radio.checked = false;
        setCheck = null;
      }
    };
  })

  return (
    <React.Fragment>
      <div className="grid grid-cols-6 flex-1">
        <div className="col-span-1">
          <Sidebar />
        </div>
        <div className="col-span-5 bg-[#F8F8F8] p-8">
          <div className="relative bg-white h-[calc(100%-6rem)] box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
            <div className="bg-white mb-auto px-6  py-4 mt-5 md:rounded w-full">
              <fieldset>

                <div className="flex items-center justify-center my-2 w-full gap-4">
                  <h3 className="font-bold md:text-lg text-lg">
                    {" "}
                    {TextData.profile.expSignificatives.section.title}
                  </h3>
                </div>
                
                {
                    (
                      profile.cvLanguage === 'fr'
                        ? profile.expSignificatives.length < 1
                        : profile.expSignificatives_en.length < 1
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
                {(profile.cvLanguage === "fr" ? profile.expSignificatives : profile.expSignificatives_en).map((exp, index) => {
                  return (
                    <div key={index}>
                      <div className="row mb-2 joyride-experience relative ">
                        {/*<button type="button" className="absolute -bottom-3 -right-8"><AskIcon onClick={resetJoyride}*/}
                        {/*                                                                       className="fill-greenTW [aspect-ratio:1] w-[35px]"/>*/}
                        {/*</button>*/}
                        <ExperienceAccordion index={index} expSignificativesLength={ profile.cvLanguage === 'fr'
                          ? profile.expSignificatives.length : profile.expSignificatives_en.length } addExpSig={addExpSig} deleteExpSig={deleteExpSig}>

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
                                  <ProjectAccordion index={index} i={i} projectsLength={exp.projets.length} addProjet={addProjet} deleteProjet={deleteProjet}>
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
                                                            fill="#FF0000" fill-opacity="0.5" />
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
                                                            fill="#93A84C" />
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

            {(isAllValid && eventType === "editing") && <button type="submit" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon onClick={handleSave} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
            {(eventType === "disabled") && <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
            {(eventType === "loading") && <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'><Loader size="15px" border="2px" color="#93a84c" /></button>}
            {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}

            {test === true ? (
              !isAllValid ? (
                <div className="text-red-500">* Champs obligatoires - Veuillez remplir tous les champs. </div>
              ) : (
                null)
            )
              : null
            }
          </div>
          <FooterBase />
        </div>
      </div>
    </React.Fragment>
  );
};

export default UpdateProfileProjects;