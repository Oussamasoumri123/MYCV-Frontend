import React, {  useState } from "react";
import TextData from "../../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../../Redux/profileReducer";
import { ReactComponent as TrashIcon } from "./../../assets/SVGs/trash.svg";
import {useNavigate} from "react-router-dom";
import {useRequest} from "../../hooks/useRequest";
import Loader from "../Loader/Loader";
import { ReactComponent as EditIcon } from "./../../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../../assets/SVGs/check.svg"
import data from "../../static/fr.json";
import DatePicker from "react-datepicker";
/**
 * @author Oussama EL BENNEY
 */
const ProjectsUpdateStep = (onIndexChange) => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  const [test, setTest] = useState(false);
  const [eventType, setEventType] = useState("disabled");
  const [isValid, setIsValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState("");

  const {doRequest : UpdateProfileRequest , errors : UpdateProfileErrors, isLoading  } = useRequest({
    url : "/profil/update",
    method : "put",
    onSuccess : (data) => {
      history("/Profil");
    }
  })
  const handleSave = async (event) => {
    event.preventDefault()
    if (isAllValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile );
      setEventType("disabled");
    }
  };
 
/**
 * @author Dorsaf ELHAMEDI
 * Vérification des champs obligatoires
 */
  const invalidFields = [];
  // Vérifiaction des champs de l'expererience Significative
  const isAllValid = profile.expSignificatives.every((exp) => {
   const isEmployeurValid = exp.employeur.trim() !== "";
   const isExpFromperiodeValid = exp.expperiode.from  && new Date(exp.expperiode.from) != "Invalid Date";
   const isExpToperiodeValid = exp.expperiode.to && (exp.expperiode.to ==="current" || new Date(exp.expperiode.to) != "Invalid Date" );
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
     const isPjtFromperiodeValid =  projet.pjtperiode.from && new Date(projet.pjtperiode.from) != "Invalid Date";
     const isPjtToperiodeValid = projet.pjtperiode.to && (projet.pjtperiode.to ==="current" || new Date(projet.pjtperiode.to) != "Invalid Date" ) ;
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
 
     return isClientValid && isPjtToperiodeValid  && isPjtFromperiodeValid && isContexteValid && areTachesValid && areTachesNotEmpty;
   });
 
   return invalidFields.length === 0 && areProjetAttributesValid;
  });
 
 
 
/**
 * @author Dorsaf ELHAMEDI
 *Vérification s'il y a une valeur dans le champ :
 * si vide, alors borderColor = rouge, sinon, borderColor = vert.
 */
const handleChangeAttribute = (e, elementId,index) => {
   
    index++
    const id =elementId+index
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
  myRadios.forEach(function(radio) {
    radio.onClick=function(){
    if (setCheck !== radio) {
      setCheck = radio;
  }
  else{
    radio.checked = false;
    setCheck = null;
  }};
})
 
  return (
    <React.Fragment>
      <div className="relative bg-white box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
        {eventType !== "editing" ?

          <div className="bg-white px-6  py-4 md:rounded-xl w-full ">
            <fieldset>
              <div className="flex items-center justify-between">
                <legend className="mb-4 text-2xl font-semibold">
                  {" "}
                  {TextData.profile.expSignificatives.section.title}
                </legend>
              </div>
              {profile.expSignificatives?.map((exp, index) => {
                return (
                  <div key={index}>
                    <div className="row mb-2 ">
                      <div className="flex flex-col">
                        <div className="border relative mb-4 md:rounded-[25px] flex-col tab w-full overflow-hidden">
                          <input
                            className="absolute opacity-0 "
                            id={"expertise" + (index + 1)}
                            type="checkbox"
                            name="tabs"
                          ></input>

                          <label
                            className=" px-4 pt-4 pb-4 text-xl w-full font-semibold md:rounded-t-[25px] bg-gray-50"
                            htmlFor={"expertise" + (index + 1)}
                          >
                            {data.profile.expSignificatives.section
                                .expertiseNumberLabel +
                              (index + 1)}
                          </label>
                          <div className="tab-content overflow-hidden  leading-normal">
                            <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                              <div className="flex flex-col gap-2  mb-3">
                                <label htmlFor="employeur" className="form-label">
                                  {
                                    TextData.profile.expSignificatives.section
                                      .employeurLabel
                                  }
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                  id="employeur"
                                  name="employeur"
                                  placeholder={
                                    TextData.profile.placeholders.NomEmployeur
                                  }
                                  value={exp.employeur || ""}
                                  readOnly
                                />
                              </div>
                              <div className="flex flex-col gap-2  mb-3">
                                <label htmlFor="expposte" className="form-label">
                                  {
                                    TextData.profile.expSignificatives.section
                                      .posteLabel
                                  }
                                </label>
                                <input
                                  type="text"
                                  className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                  id="expposte"
                                  name="expposte"
                                  placeholder={
                                    TextData.profile.placeholders.posteOccupee
                                  }
                                  value={exp.expposte || ""}
                                  readOnly
                                />
                              </div>
                              <div className="flex flex-col gap-2  mb-3">
                                <label htmlFor="fromDate" className="form-label">
                                  {
                                    TextData.profile.expSignificatives.section
                                      .fromDateLabel
                                  }
                                </label>
                                <DatePicker
                                  className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                  id="fromDate"
                                  selected={exp.expperiode.from}
                                  readOnly
                                  dateFormat="dd/MM/yyyy"
                                />
                              </div>
                              <div className="flex flex-col gap-2  mb-3">
                                <label htmlFor="endDate" className="form-label">
                                  {
                                    TextData.profile.expSignificatives.section
                                      .endDateLabel
                                  }
                                </label>

                                {/* * @author Oussama El Benney
                                   Add the case where the experience is current
                             */}
                                {exp.expperiode.to === "current" ?
                                  <div className="bg-gray-100 p-2 font-semibold rounded-md ">
                                    {TextData.profile.expSignificatives.section.endDateCurrent}
                                  </div> :
                                  <DatePicker
                                    className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                    id="endDate"
                                    selected={exp.expperiode.to}
                                    readOnly
                                    dateFormat="dd/MM/yyyy"
                                  />
                                }
                              </div>
                            </div>
                            {exp.projets?.map((projet, i) => {
                              return (
                                <div key={i} className=" mx-4">
                                  <div className="container ">
                                    <div className="border   mb-4 md:rounded-[25px] tab w-full overflow-auto ">
                                      <input
                                        className="absolute opacity-0 "
                                        id={
                                          "project" +
                                          (i + 1) +
                                          "exp" +
                                          (index + 1)
                                        }
                                        type="radio"
                                        name="tabs2"
                                      ></input>
                                      <label
                                        className=" px-4  pt-4 pb-4 text-xl font-semibold md:rounded-t-[25px] bg-gray-50"
                                        htmlFor={
                                          "project" +
                                          (i + 1) +
                                          "exp" +
                                          (index + 1)
                                        }
                                      >
                                        {TextData.profile.expSignificatives
                                            .section.projetNumberLabel +
                                          (i + 1)}
                                      </label>
                                      <div className="tab-content overflow-hidden  leading-normal">
                                        <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                                          <div className="flex flex-col gap-2  mb-3">
                                            <label
                                              htmlFor="client"
                                              className="form-label"
                                            >
                                              {
                                                TextData.profile.expSignificatives
                                                  .section.clientLabel
                                              }
                                            </label>
                                            <input
                                              type="text"
                                              className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                              id="client"
                                              name="client"
                                              placeholder={
                                                TextData.profile.placeholders
                                                  .NomClient
                                              }
                                              value={projet.client || ""}
                                              readOnly
                                            />
                                          </div>
                                          <div className="flex flex-col gap-2  mb-3">
                                            <label
                                              htmlFor="contexte"
                                              className="form-label"
                                            >
                                              {
                                                TextData.profile.expSignificatives
                                                  .section.contexteLabel
                                              }
                                            </label>
                                            <input
                                              type="text"
                                              className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                              id="contexte"
                                              name="contexte"
                                              placeholder={
                                                TextData.profile.placeholders
                                                  .contexte
                                              }
                                              value={projet.contexte || ""}
                                              readOnly
                                            />
                                          </div>
                                          <div className="flex flex-col gap-2  mb-3">
                                            <label
                                              htmlFor="fromDate"
                                              className="form-label"
                                            >
                                              {
                                                TextData.profile.expSignificatives
                                                  .section.fromDateLabel
                                              }
                                            </label>
                                            <DatePicker
                                              className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                              id="fromDate"
                                              selected={projet.pjtperiode.from}
                                              readOnly
                                              dateFormat="dd/MM/yyyy"
                                            />
                                          </div>
                                          <div className="flex flex-col gap-2  mb-3">
                                            <label
                                              htmlFor="endDate"
                                              className="form-label"
                                            >
                                              {
                                                TextData.profile.expSignificatives
                                                  .section.endDateLabel
                                              }
                                            </label>
                                            {/* * @author Oussama El Benney
                                                Add the case where the experience is current
                                          */}
                                            {projet.pjtperiode.to === "current" ?
                                              <div className="bg-gray-100 p-2 font-semibold rounded-md ">
                                                {TextData.profile.expSignificatives.section.endDateCurrent}
                                              </div> :
                                              <DatePicker
                                                className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                                id="endDate"
                                                selected={projet.pjtperiode.to}
                                                readOnly
                                                dateFormat="dd/MM/yyyy"
                                              />
                                            }

                                          </div>
                                        </div>
                                        <div className="flex  flex-col justify-between md:gap-x-5 gap-y-5 ">
                                          {projet.taches?.map((tache, j) => {
                                            return (
                                              <div
                                                className=" flex  px-4 pb-4 w-full"
                                                key={j}
                                              >
                                                <span className="border border-r-0  rounded-l-md px-4 py-1 bg-gray-50">
                                                  {TextData.profile
                                                      .expSignificatives.section
                                                      .tacheLabel +
                                                    (j + 1)}
                                                </span>
                                                <textarea
                                                  className="w-full  border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                                                  aria-label="With textarea"
                                                  name="tache"
                                                  id="tache"
                                                  value={tache || ""}
                                                  readOnly
                                                ></textarea>
                                              </div>
                                            );
                                          })}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </fieldset>
          </div>
  :
            // Expériences Significatives 
            <div className="bg-white pb-6 mb-auto mt-5 md:rounded-[35px] w-full">
              <fieldset>
                <div className="flex items-center justify-between">
                  <legend className="mb-4 text-2xl font-semibold text-left">
                    {" "}
                    {TextData.profile.expSignificatives.section.title}
                  </legend>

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
                </div>
                {profile.expSignificatives.map((exp, index) => {
                  return (
                    <div key={index}>
                      <div className="row mb-2 ">
                        <div className="flex flex-col">
                          <div className="border relative mb-4 md:rounded-[25px] flex-col tab w-full overflow-hidden">
                            <input
                              className="absolute opacity-0 "
                              id={"expertise" + (index + 1)}
                              type="checkbox"
                              name="tabs"
                            ></input>

                            <label
                              className=" px-4 pt-4 pb-4 text-xl w-full font-semibold md:rounded-t-[25px] bg-gray-50"
                              htmlFor={"expertise" + (index + 1)}
                            >
                              {"Expérience N° " + (index + 1)}
                            </label>
                            <TrashIcon
                              className="absolute top-[17px] right-14 fill-red-500 hover:fill-red-600 duration-200 delay-75 cursor-pointer h-7 w-7"
                              onClick={(e) => deleteExpSig(e, index)}
                            />

                            <div className="tab-content overflow-hidden  leading-normal">
                              <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                                <div className="flex flex-col gap-2  mb-3">
                                  <label htmlFor={`employeur${index + 1}`} className="form-label">
                                    {
                                      TextData.profile.expSignificatives.section
                                        .employeurLabel
                                    }
                                    {test &&<span className="text-red-500">
                                {
                                  TextData.profile.expSignificatives.section
                                    .etoile
                                }
                              </span>}

                                  </label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                    id={`employeur${index + 1}`}
                                    name="employeur"
                                    placeholder={
                                      TextData.profile.placeholders.NomEmployeur
                                    }
                                    value={exp.employeur}
                                    onChange={(e) =>{
                                      handleChangeAttribute(e,"employeur",index)
                                      updateExpSig(
                                        index,
                                        e.target.name,
                                        e.target.value
                                      )}
                                    }
                                  />
                                </div>
                                <div className="flex flex-col gap-2  mb-3">
                                  <label htmlFor={`expposte${index + 1}`} className="form-label">
                                    {
                                      TextData.profile.expSignificatives.section
                                        .posteLabel
                                    } {test &&<span className="text-red-500">
                              {
                                TextData.profile.expSignificatives.section
                                  .etoile
                              }
                            </span>}
                                  </label>
                                  <input
                                    type="text"
                                    className="w-full px-3 py-1.5 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                    id={`expposte${index + 1}`}
                                    name="expposte"
                                    placeholder={
                                      TextData.profile.placeholders.posteOccupee
                                    }
                                    value={exp.expposte}
                                    onChange={(e) =>{
                                      handleChangeAttribute(e,"expposte",index)
                                      updateExpSig(
                                        index,
                                        e.target.name,
                                        e.target.value
                                      )}
                                    }
                                  />
                                </div>
                                <div className="flex flex-col gap-2  mb-3">
                                  <label htmlFor={`fromDate${index + 1}`} className="form-label">
                                    {
                                      TextData.profile.expSignificatives.section
                                        .fromDateLabel
                                    } {test &&<span className="text-red-500">
                              {
                                TextData.profile.expSignificatives.section
                                  .etoile
                              }
                            </span>}
                                  </label>




                                  <input
                                    type="date"
                                    className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                    value={exp.expperiode.from && (new Date(exp.expperiode.from) !="Invalid Date")  ? exp.expperiode.from.toISOString().split('T')[0] : ''}
                                    id={`fromDate${index + 1}`}
                                    onChange={(e) =>
                                    {
                                      handleChangeAttribute(e,"fromDate",index)
                                      updateDateExpSig(index, "from", new Date(e.target.value))
                                    }}
                                  />

                                  {/* * @author Dorsaf ELHAMEDI
                                    Utilisation d'une input de type date
                             */}

                                </div>
                                <div className="flex flex-col gap-2  mb-3">
                                  <label htmlFor={`endDate${index + 1}`} className="form-label">
                                    {
                                      TextData.profile.expSignificatives.section
                                        .endDateLabel
                                    } {test &&<span className="text-red-500">
                              {
                                TextData.profile.expSignificatives.section
                                  .etoile
                              }
                            </span>}
                                  </label>



                                  {/* * @author Dorsaf ELHAMEDI
                                    Utilisation d'une input de type date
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
                                      value={exp.expperiode.to && (new Date(exp.expperiode.to) !="Invalid Date")  ? exp.expperiode.to.toISOString().split('T')[0] : ''}
                                      id={`endDate${index + 1}`}
                                      onChange={(e) =>
                                      {
                                        handleChangeAttribute(e,"endDate",index);
                                        updateDateExpSig(index, "to", new Date(e.target.value))
                                      }}
                                    />
                                  }
                                  <fieldset>
                                    <legend className="sr-only">Checkboxes</legend>
                                    <label htmlFor={`endDateExpCurrent${index + 1}`} className="flex cursor-pointer items-start gap-4 hover:bg-gray-100 rounded-md px-2 ">
                                      <div className="flex items-center">
                                        &#8203;
                                        <input type="checkbox" className="h-5 w-5 rounded border-gray-300 accent-greenTW  checked:appearance-auto bg-white " id={`endDateExpCurrent${index + 1}`}
                                               onChange={(e) => {
                                                 if (e.target.checked) {
                                                   updateDateExpSig(index, "to", "current");
                                                 }
                                                 else {
                                                   updateDateExpSig(index, "to", new Date());
                                                 }
                                               }}
                                               checked={exp.expperiode.to === "current" ? true : false}
                                        />
                                      </div>
                                      <div>
                                        <strong className="font-medium text-gray-900"> {TextData.profile.expSignificatives.section.endDateCurrent} </strong>
                                      </div>
                                    </label>
                                  </fieldset>

                                </div>
                              </div>
                              {exp.projets.map((projet, i) => {
                                return (
                                  <div key={i} className=" mx-4">
                                    <div className="container ">
                                      <div className="border   mb-4 md:rounded-[25px] tab w-full overflow-auto ">
                                        <input
                                          className="absolute opacity-0 "
                                          id={
                                            "project" + (i + 1) + "exp" + (index + 1)
                                          }
                                          type="radio"
                                          name="tabs2"
                                        ></input>
                                        <label
                                          className=" px-4  pt-4 pb-4 text-xl font-semibold md:rounded-t-[25px] bg-gray-50"
                                          htmlFor={
                                            "project" + (i + 1) + "exp" + (index + 1)
                                          }
                                        >
                                          {TextData.profile.expSignificatives.section
                                              .projetNumberLabel +
                                            (i + 1)}
                                        </label>
                                        <div className="tab-content overflow-hidden  leading-normal">
                                          <div className="grid grid-cols-2 gap-2 gap-x-6 p-4">
                                            <div className="flex flex-col gap-2  mb-3">
                                              <label
                                                htmlFor={`client${index + 1}`}
                                                className="form-label"
                                              >
                                                {
                                                  TextData.profile.expSignificatives
                                                    .section.clientLabel
                                                } {test &&<span className="text-red-500">
                                          {
                                            TextData.profile.expSignificatives.section
                                              .etoile
                                          }
                                        </span>}
                                              </label>
                                              <input
                                                type="text"
                                                className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                                id= {`client${index + 1}`}
                                                name="client"
                                                placeholder={
                                                  TextData.profile.placeholders
                                                    .NomClient
                                                }
                                                value={projet.client}
                                                onChange={(e) =>
                                                {

                                                  handleChangeAttribute(e,"client",index);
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
                                                htmlFor= {`contexte${index + 1}`}
                                                className="form-label"
                                              >
                                                {
                                                  TextData.profile.expSignificatives
                                                    .section.contexteLabel
                                                } {test &&<span className="text-red-500">
                                          {
                                            TextData.profile.expSignificatives.section
                                              .etoile
                                          }
                                        </span>}
                                              </label>
                                              <input
                                                type="text"
                                                className="px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                                id={`contexte${index + 1}`}
                                                name="contexte"
                                                placeholder={
                                                  TextData.profile.placeholders
                                                    .contexte
                                                }
                                                value={projet.contexte}
                                                onChange={(e) =>
                                                {
                                                  handleChangeAttribute(e,"contexte",index);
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
                                                } {test &&<span className="text-red-500">
                                          {
                                            TextData.profile.expSignificatives.section
                                              .etoile
                                          }
                                        </span>}
                                              </label>
                                              {/* * @author Dorsaf ELHAMEDI
                                                  Utilisation d'une input de type date
                                          */}
                                              <input
                                                type="date"
                                                className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                                value={projet.pjtperiode.from && (new Date(projet.pjtperiode.from) !="Invalid Date")  ? projet.pjtperiode.from.toISOString().split('T')[0] : ''}
                                                id= {`fromDatePjt${index + 1}`}
                                                onChange={(e) =>
                                                {
                                                  handleChangeAttribute(e,"fromDatePjt",index);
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
                                                } {test &&<span className="text-red-500">
                                          {
                                            TextData.profile.expSignificatives.section
                                              .etoile
                                          }
                                        </span>}
                                              </label>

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
                                                  value={projet.pjtperiode.to && (new Date(projet.pjtperiode.to) !="Invalid Date")  ? projet.pjtperiode.to.toISOString().split('T')[0] : ''}
                                                  id={`endDatePjt${index + 1}`}
                                                  onChange={(e) =>{
                                                    handleChangeAttribute(e,"endDatePjt",index);
                                                    updateDateProjet(index, i, "to", new Date(e.target.value))
                                                  }}
                                                />}
                                              <fieldset>
                                                <legend className="sr-only">Checkboxes</legend>
                                                <label htmlFor={`endDatePjtCurrent${index + 1}`} className="flex cursor-pointer items-start gap-4 hover:bg-gray-100 rounded-md px-2 ">
                                                  <div className="flex items-center">
                                                    &#8203;
                                                    <input type="checkbox" className="h-5 w-5 rounded border-gray-300 accent-greenTW  checked:appearance-auto bg-white " id={`endDatePjtCurrent${index + 1}`}
                                                           onChange={(e) => {
                                                             if (e.target.checked) {
                                                               updateDateProjet(index, i, "to", "current");
                                                             }
                                                             else {
                                                               updateDateProjet(index, i, "to", new Date());
                                                             }
                                                           }}
                                                           checked={projet.pjtperiode.to === "current" ? true : false}
                                                    />
                                                  </div>
                                                  <div>
                                                    <strong className="font-medium text-gray-900"> {TextData.profile.expSignificatives.section.endDateCurrent} </strong>
                                                  </div>
                                                </label>
                                              </fieldset>

                                              {/* <DatePicker
                                          className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                          id="endDate"
                                          selected={projet.pjtperiode.to}
                                          onChange={(date) =>
                                            updateDateProjet(
                                              index,
                                              i,
                                              "to",
                                              date
                                            )
                                          }
                                          dateFormat="MM/yyyy"
                                        /> */}
                                            </div>
                                          </div>
                                          <div className="flex  flex-col justify-between md:gap-x-5 gap-y-5 ">
                                            {projet.taches.map((tache, j) => {
                                              return (
                                                <div
                                                  className=" flex  px-4 pb-4 w-full"
                                                  key={j}
                                                >
                                            <span className="border border-r-0  rounded-l-md px-4 py-1 w-1/4 flex items-center justify-center bg-gray-50">
                                              {TextData.profile
                                                  .expSignificatives.section
                                                  .tacheLabel +
                                                (j + 1)}
                                              {test &&<span className="text-red-500">
                                {
                                  TextData.profile.expSignificatives.section
                                    .etoile
                                }
                              </span>}
                                            </span>
                                                  <textarea
                                                    className="w-full  border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200  ring-offset-1"
                                                    aria-label="With textarea"
                                                    name="tache"
                                                    id={`tache${index + 1}`}
                                                    value={tache}
                                                    onChange={(e) =>{
                                                      handleChangeAttribute(e,"tache",index);
                                                      updateTache(
                                                        index,
                                                        i,
                                                        j,
                                                        e.target.value
                                                      )
                                                    }}
                                                  ></textarea>
                                                  <div className="flex flex-col justify-between gap-1 self-start">
                                                    {projet.taches.length > 1 ? (
                                                      <button
                                                        className="bg-rose-500  hover:bg-rose-700 text-white font-bold py-2 px-3 rounded ml-1 "
                                                        type="button"
                                                        id="supptache"
                                                        onClick={(e) =>
                                                          deleteTache(e, index, i, j)
                                                        }
                                                      >
                                                        <i
                                                          className={
                                                            TextData.profile.buttons
                                                              .delete.icon
                                                          }
                                                        ></i>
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
                                                        className="bg-greenTW hover:bg-greenTW text-white font-semibold py-2 px-3 rounded  ml-1"
                                                        type="button"
                                                        id="addtache"
                                                      >
                                                        <i
                                                          className={
                                                            TextData.profile.buttons
                                                              .add.icon
                                                          }
                                                        ></i>
                                                      </button>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                </div>
                                              );
                                            })}
                                          </div>
                                          <div className="col-12 ">
                                            {exp.projets.length > 1 ? (
                                              <button
                                                onClick={(e) =>
                                                  deleteProjet(e, index, i)
                                                }
                                                type="button"
                                                className="bg-rose-500 hover:bg-rose-700 text-white font-semibold py-1 px-3 rounded mb-3 ml-2"
                                              >
                                                {
                                                  TextData.profile.expSignificatives
                                                    .section.buttons.deleteProjet
                                                    .label
                                                }
                                                {i + 1}
                                              </button>
                                            ) : (
                                              ""
                                            )}{" "}
                                            {i === exp.projets.length - 1 ? (
                                              <button
                                                onClick={(e) => addProjet(e, index)}
                                                type="button"
                                                className="bg-greenTW hover:bg-greenTW text-white font-semibold py-1 px-3 rounded mb-3 ml-2"
                                              >
                                                {
                                                  TextData.profile.expSignificatives
                                                    .section.buttons.addProjet.label
                                                }
                                              </button>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </fieldset>
            </div>
        }
        {(isAllValid && eventType === "editing") && <button type="submit" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon onClick={handleSave} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
        {(eventType === "disabled") && <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
        {(eventType === "loading") && <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'><Loader size="15px" border="2px" color="#93a84c" /></button>}
        {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}
     
      {test === true ? (
        !isAllValid ? (
          <div className="text-red-500">* Champs obligatoires - Veuillez remplir tous les champs. </div>
        ) : (
null        )
        )
        : null
      }
      </div>
    </React.Fragment>
  );
};
 
export default ProjectsUpdateStep;