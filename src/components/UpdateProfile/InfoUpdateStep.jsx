import React, { useEffect, useState } from "react";
import TextData from "../../static/fr.json";
import data from "../../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../../Redux/profileReducer";
import PosteFilter from "../posteFilter";
import Loader from "../Loader/Loader";
import { ReactComponent as EditIcon } from "./../../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../../assets/SVGs/check.svg"
import { useRequest } from "../../hooks/useRequest";
import { useNavigate } from "react-router-dom";
import Select from "react-select"
/**
 * @author Oussama EL BENNEY
 */
const InfoUpdateStep = () => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  console.log(profile.grade)
  const [eventType, setEventType] = useState("disabled");
  const [isValid, setIsValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState("");
  const [grades, setGrades] = useState([])
  const [metiers, setMetiers] = useState([])

  
  //description
  /*  const updateDescription = (value) => {
     // update form data
     dispatch(profileActions.updateDescription({ value }));
   }; */

  const { doRequest: UpdateProfileRequest, errors: UpdateProfileErrors, isLoading } = useRequest({
    url: "/profil/update",
    method: "put",
    onSuccess: (data) => {
      history("/Profil");
    }
  })

  const handleSave = async (event) => {
    event.preventDefault()
    if (isValid) {
      setEventType("loading")
      console.log(profile.grade ? profile.grade._id : null)
      await UpdateProfileRequest({ ...profile, grade: profile.grade ? profile.grade._id : null, metier: profile.metier ? profile.metier._id : null  });
      setEventType("disabled");
    }
  };

  //langue
  const updateLangue = (e) => {
    // update form data languages.name

    dispatch(
      profileActions.updateLangue({
        name: e.target.name,
        value: e.target.checked,
      })
    );
  };

  const { doRequest: getRanksList } = useRequest({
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
  const gradeOptions = grades?.map((element) => ({ value: element.gradeName, label: element.gradeName }))
  const metierOptions = metiers?.map((element) => ({value: element.metierName, label: element.metierName}))

  useEffect(() => {
    getRanksList()
    getMetiersList()
  }, [])

  const handleGradeChange = (selectedOption) => {
    const selectedGrade = grades.find((element) => element.gradeName === selectedOption.value)
    dispatch(profileActions.updateGrade({ grade: selectedGrade ?? null }))
  }
  const handleMetierChange = (selectedOption) => {
    const selectedMetier = metiers.find((element) => element.metierName === selectedOption.value)
    dispatch(profileActions.updateMetier({ metier: selectedMetier ?? null }))
  }


  return (
    <React.Fragment>

      {/*A propos moi */}
      <div className="relative bg-white box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full ">
        {eventType !== "editing" ?
          // Poste actuelle 
          <div className=" px-6 py-4 md:rounded-xl w-full bg-yellow-100">
            {profile.poste ? (
              <div className="flex md:flex-row flex-col justify-between md:gap-x-5 gap-y-5">
                <div className="flex md:w-2/5 w-full h-14 mx-auto">
                  <span className="border border-r-0 rounded-l-md px-2 py-1 bg-gray-50 sm:w-1/5 w-20 flex items-center justify-center">
                    {data.profile.placeholders.poste}
                  </span>
                  <input
                    type="text"
                    aria-label={data.profile.placeholders.poste}
                    className="border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                    id="name"
                    name="name"
                    label={data.profile.placeholders.poste}
                    value={profile.poste.name || ""}
                    readOnly
                  />
                </div>
                <div className="flex w-full h-14 mx-auto">
                  <span className="border border-r-0 rounded-l-md px-2 py-1 bg-gray-50 w-fit flex items-center justify-center">
                    {data.profile.placeholders.years}
                  </span>
                  <input
                    aria-label={data.profile.placeholders.years}
                    className="border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                    id="years"
                    name="years"
                    label={data.profile.placeholders.years}
                    type="number"
                    value={profile.poste.years || ""}
                    readOnly
                  />
                </div>
              </div>
            ) : (
              ""
            )}
            <div className="flex md:flex-row flex-col md:gap-x-5 gap-y-5">
              <div className="flex md:w-2/5 mt-7 w-11/12 h-14">
                <span className="border border-r-0 rounded-l-md px-2 py-1 bg-gray-50 sm:w-1/5 w-20 flex items-center justify-center">
                  Grade
                </span>
                <input
                  type="text"
                  className="border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                  id="grade"
                  name="grade"
                  label={data.profile.placeholders.poste}
                  value={profile.grade?.gradeName || "non spécifié"}
                  readOnly
                />
              </div>
              <div className="flex md:w-2/5 mt-7 w-11/12 h-14">
                <span className="border border-r-0 rounded-l-md px-2 py-1 bg-gray-50 sm:w-1/5 w-20 flex items-center justify-center">
                  Métier
                </span>
                <input
                  type="text"
                  className="border rounded-r-md px-2 py-1 border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                  id="metier"
                  name="metier"
                  label={data.profile.placeholders.poste}
                  value={profile.metier?.metierName || "non spécifié"}
                  readOnly
                />
              </div>
            </div>
            {/*Langues */}
            {profile.langues ? (
              <div className="mt-4">
                <fieldset>
                  <legend className="mb-4 text-2xl font-semibold text-start">
                    {data.profile.placeholders.langue}
                  </legend>
                </fieldset>
                <div className="flex flex-row justify-around flex-wrap gap-x-2 gap-y-4">
                  {profile.langues.FR ? (
                    <div className="flex flex-row gap-0.5 md:gap-2 ">
                      {data.profile.flags.FR.label}{" "}
                      <img
                        width="42"
                        alt={TextData.profile.flags.FR.alt}
                        src={TextData.profile.flags.FR.imageSrc}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  {profile.langues.EN ? (
                    <div className="flex flex-row gap-0.5 md:gap-2 ">
                      {data.profile.flags.EN.label}{" "}
                      <img
                        width="42"
                        alt={TextData.profile.flags.EN.alt}
                        src={TextData.profile.flags.EN.imageSrc}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  {profile.langues.ES ? (
                    <div className="flex flex-row gap-0.5 md:gap-2 ">
                      {data.profile.flags.ES.label}{" "}
                      <img
                        width="42"
                        alt={TextData.profile.flags.ES.alt}
                        src={TextData.profile.flags.ES.imageSrc}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  {profile.langues.IT ? (
                    <div className="flex flex-row gap-0.5 md:gap-2 ">
                      {data.profile.flags.IT.label}{" "}
                      <img
                        width="42"
                        alt={TextData.profile.flags.IT.alt}
                        src={TextData.profile.flags.IT.imageSrc}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  {profile.langues.DE ? (
                    <div className="flex flex-row gap-0.5 md:gap-2 ">
                      {data.profile.flags.DE.label}{" "}
                      <img
                        width="42"
                        alt={TextData.profile.flags.DE.alt}
                        src={TextData.profile.flags.DE.imageSrc}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
          :
          // A propos moi 
          <div >
            <div className="bg-white px-6 py-4 md:rounded-[35px] flex-1 w-full">

              {/*Poste actuelle */}
              <PosteFilter />
              {/*added metier*/}
              <div className="flex flex-col my-5">
                <label className="text-start text-lime-800 font-semibold text-sm">Métier</label>
                <Select
                  className="basic-single z-1"
                  classNamePrefix="select"
                  placeholder={profile.metier?.metierName || "Choisir votre métier"}
                  defaultValue={metierOptions.length > 0 ? "Choisir votre métier" : null}
                  isSearchable={false}
                  name="color"
                  onChange={handleMetierChange}
                  options={metierOptions}
                  styles={{
                    control: (provided, state) => ({
                      ...provided,
                      backgroundColor: "white",
                      borderColor: state.isFocused ? "#93a84f" : "#93a84f",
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
              <div className="flex flex-col my-5">
                <label className=" text-start text-lime-800 font-semibold text-sm">Grade</label>
                <Select
                  className="basic-single z-0"
                  classNamePrefix="select"
                  placeholder={profile.grade?.gradeName || "Choisir votre grade"}
                  defaultValue={gradeOptions.length > 0 ? "Choisir votre grade" : null}
                  isSearchable={false}
                  name="color"
                  onChange={handleGradeChange}
                  options={gradeOptions}
                  styles={{
                    control: (provided, state) => ({
                      ...provided,
                      backgroundColor: "white",
                      borderColor: state.isFocused ? "#93a84f" : "#93a84f",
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

              {/* {profile.poste ? (
          <div className="flex  flex-col justify-start gap-y-5">
            <div className="flex flex-col  ">
              <h1 className=" text-start text-lime-800 font-semibold  text-sm">
                {TextData.profile.placeholders.poste}
              </h1>

              <input
                type="text"
                aria-label="Poste Actuelle"
                className=" border-2 grow rounded-md px-2 py-2 border-neutral-300 outline-none text-neutral-700 duration-200 focus:border-greenTW ring-offset-1"
                id="name"
                name="name"
                label={TextData.profile.placeholders.poste}
                defaultValue={profile.poste?.name}
                onChange={(e) => updatePosteInfo(e)}
              />
            </div>
            <div className="flex flex-col">
              <h1 className=" text-start text-lime-800 font-semibold  text-sm">
                {TextData.profile.placeholders.years}
              </h1>
              <input
                aria-label="Nombres d'années"
                className=" border-2 grow rounded-md px-2 py-2 border-neutral-300 outline-none text-neutral-700 duration-200 focus:border-greenTW ring-offset-1"
                id="years"
                name="years"
                label={TextData.profile.placeholders.years}
                type="number"
                defaultValue={profile.poste?.years}
                onChange={(e) => updatePosteInfo(e)}
                min={0}
              />
            </div>
          </div>
        ) : (
          ""
        )} */}
            </div>
            {/*Langues */}
            {profile.langues ? (
              <div className="bg-white p-6 md:rounded-[35px] w-full">
                <fieldset>
                  <legend className="mb-4 text-2xl font-semibold text-left">
                    {data.profile.placeholders.langue}
                  </legend>
                </fieldset>
                <div className="flex flex-row justify-around flex-wrap gap-x-2 gap-y-4">
                  <div className="flex flex-row gap-0.5 md:gap-2 ">
                    <input
                      className="form-check-input accent-lime-600"
                      type="checkbox"
                      checked={profile.langues?.FR}
                      id="FR"
                      name="FR"
                      onChange={updateLangue}
                    />
                    <label className="form-check-label" htmlFor="FR">
                      {TextData.profile.flags.FR.label}{" "}
                    </label>
                    <img
                      width="42"
                      alt={TextData.profile.flags.FR.alt}
                      src={TextData.profile.flags.FR.imageSrc}
                    />
                  </div>
                  <div className="flex flex-row gap-0.5 md:gap-2 ">
                    <input
                      className="form-check-input accent-lime-600"
                      type="checkbox"
                      checked={profile.langues?.EN}
                      id="EN"
                      name="EN"
                      onChange={updateLangue}
                    />
                    <label className="form-check-label" htmlFor="EN">
                      {TextData.profile.flags.EN.label}{" "}
                    </label>
                    <img
                      width="42"
                      alt={TextData.profile.flags.EN.alt}
                      src={TextData.profile.flags.EN.imageSrc}
                    />
                  </div>
                  <div className="flex flex-row gap-0.5 md:gap-2 ">
                    <input
                      className="form-check-input accent-lime-600"
                      type="checkbox"
                      checked={profile.langues?.ES}
                      id="ES"
                      name="ES"
                      onChange={updateLangue}
                    />
                    <label className="form-check-label" htmlFor="ES">
                      {TextData.profile.flags.ES.label}{" "}
                    </label>
                    <img
                      width="42"
                      alt={TextData.profile.flags.ES.alt}
                      src={TextData.profile.flags.ES.imageSrc}
                    />
                  </div>
                  <div className="flex flex-row gap-0.5 md:gap-2 ">
                    <input
                      className="form-check-input accent-lime-600"
                      type="checkbox"
                      checked={profile.langues?.IT}
                      id="IT"
                      name="IT"
                      onChange={updateLangue}
                    />
                    <label className="form-check-label" htmlFor="IT">
                      {TextData.profile.flags.IT.label}{" "}
                    </label>
                    <img
                      width="42"
                      alt={TextData.profile.flags.IT.alt}
                      src={TextData.profile.flags.IT.imageSrc}
                    />
                  </div>
                  <div className="flex flex-row gap-0.5 md:gap-2 ">
                    <input
                      className="form-check-input accent-lime-600"
                      type="checkbox"
                      checked={profile.langues?.DE}
                      id="DE"
                      name="DE"
                      onChange={updateLangue}
                    />
                    <label className="form-check-label" htmlFor="DE">
                      {TextData.profile.flags.DE.label}{" "}
                    </label>
                    <img
                      width="42"
                      alt={TextData.profile.flags.DE.alt}
                      src={TextData.profile.flags.DE.imageSrc}
                    />
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}
          </div>
        }
        {(eventType === "editing") &&
          <>
            <button type="submit" onClick={handleSave} className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon className="h-5 w-5 fill-neutral-500 hover:fill-greenTW  duration-200 cursor-pointer" /></button>
            {/*add dismiss button to dismiss changes made and return to initial state */}
            {/*<button type="button" onClick={handleDissmiss} className='right-12 bottom-4 absolute text-red-500 hover:bg-red-500/20 py-0.5 px-2 rounded '>X</button>*/}
          </>
        }
        {(eventType === "disabled") && <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
        {(eventType === "loading") && <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'><Loader size="15px" border="2px" color="#93a84c" /></button>}
        {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}
      </div>
    </React.Fragment>
  );
};

export default InfoUpdateStep;
