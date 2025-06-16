import React, { useContext } from "react";
import TextData from "../static/fr.json";
import data from "../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../Redux/profileReducer";
import { useState } from "react";
import { useEffect } from "react";
import { ReactComponent as EditIcon } from "./../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../assets/SVGs/check.svg"
import Loader from "../components/Loader/Loader";
import { useNavigate } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import { CreateProfileContext } from "./CreateProfileLayout";
import Select from "react-select";
import FormationsAccordion from "../components/FormationsAccordion";
import Sidebar from "../components/SideBar";
import FooterBase from "../components/FooterBase";
/**
 * @author Oussama EL BENNEY
 */
const UpdateProfileSkills = () => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  const [eventType, setEventType] = useState("editing");
  const [isValid, setIsValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState("");
  const [isAccordionFormationOpen, setIsAccordionFormationOpen] = useState(false);
  const [isAccordionCompetenceOpen, setIsAccordionCompetenceOpen] = useState(false);

  //eslint-disable-next-line
  const { value: postesByName, loading: loadingByName, error: errorByName, } = useSelector((state) => state.posteByName);


  const type = "update";

  const isSearchable = true;
  const CreateContext = useContext(CreateProfileContext)

  /**
   * @author Dorsaf Elhamedi
   * Ajout de la compétence sélectionnée au profil dans Redux.
   */
  const handleSelectCompetenceChange = (selectedOption) => {
    if (selectedOption.value) {
      if (type === "create") {
        CreateContext.handleChangeFormData("competences", [...CreateContext.formData.competences, selectedOption.value]);
      }
      dispatch(profileActions.addCompetence(competences.find((element) => selectedOption.value === element._id)));
    }
  };

  const deleteCompetence = (e, index) => {
    e.preventDefault();
    if (type === "create") {
      CreateContext.formData.competences.splice(index, 1);
      CreateContext.handleChangeFormData({ ...CreateContext.formData })
    }
    dispatch(profileActions.deleteCompetence({ index }));
  };
  const [competences, setCompetences] = useState([]);

  /**
   * @author Dorsaf Elhamedi
   * Récupération du poste à partir du nom de poste sélectionné.
   */
  const { doRequest: fetchPosteByPosteID, errors } = useRequest({
    url: `http://localhost:443/api/poste/getPoste/${profile.poste?._id}`,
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



  const { doRequest: UpdateProfileRequest, errors: UpdateProfileErrors, isLoading } = useRequest({
    url: "/profil/update",
    method: "put",
    onSuccess: (data) => {
      history("/Profil");
    }
  })

  // Add Formation dynamically based on language
  const addFormation = (e) => {
    e.preventDefault();
    dispatch(
      profileActions.addFormation({
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

// Update Formation Type dynamically based on language
  const updateFormationsType = (e, index) => {
    dispatch(
      profileActions.updateFormationsType({
        index,
        value: e.target.value,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

// Update Formation Info dynamically based on language
  const updateFormationsInfo = (e, index) => {
    dispatch(
      profileActions.updateFormations({
        index,
        value: e.target.value,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

// Delete Formation dynamically based on language
  const deleteFormation = (e, index) => {
    e.preventDefault();
    dispatch(
      profileActions.deleteFormation({
        index,
        language: profile.cvLanguage, // Pass the current language
      })
    );
  };

  const handleSave = async (event) => {
    event.preventDefault()
    if (isValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile);
      setEventType("disabled");
    }
  };
  /**
   * @author Dorsaf Elhamedi
   * Créer la liste d'options pour le composant Select à partir de la liste des competences envoyée dans props.
   */
  const competenceOptions = competences.map((competence) => ({
    value: competence._id,
    label: profile.cvLanguage === 'fr' ? competence.competenceName : competence.competenceName_en || competence.competenceName, // Fallback to French if English is missing
  }));

  return (
    <React.Fragment>
      <div className="grid grid-cols-6 flex-1">
        <div className="col-span-1">
          <Sidebar />
        </div>
        <div className="col-span-5 bg-[#F8F8F8] p-8">
          <div className="relative bg-white h-[calc(100%-6rem)] box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
            <div className="bg-white px-6  py-4 md:rounded-xl w-full ">
              {/* Formations */}
              <div className={`rounded-lg w-full bg-[#EFF1E9]/50 border-2 border-[#CED6B1] pb-2 my-2`}>
                <button
                  onClick={() => setIsAccordionFormationOpen(!isAccordionFormationOpen)}
                  className={`w-full flex  items-center justify-between gap-x-4 px-4 pt-4 pb-2 text-left text-sm font-medium hover:bg-opacity-90 focus:outline-none rounded-t-lg ${isAccordionFormationOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
                >
                  <div className="flex items-center gap-x-2 ml-4">
                    <svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black" strokeWidth="1.8"
                        strokeLinecap="round" />
                      <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black" strokeWidth="1.8"
                        strokeLinecap="round" />
                    </svg>
                    <span className="font-semibold text-lg">{data.profile.sections.formations.titleMin}</span>
                  </div>
                  <div className="flex ">
                    {
                      // profile.formations.length < 3 ? (
                      (
                        profile.cvLanguage === 'fr'
                          ? profile.formations.length < 3
                          : profile.formations_en.length < 3
                      ) && (
                        <button
                          onClick={(e) => {
                            if (isAccordionFormationOpen) e.stopPropagation(); // Prevent the event from bubbling up to the parent button
                            addFormation(e);
                          }}
                          type="button"
                          className="bg-white border-2 border-[#93A84C] font-bold py-2 px-2.5 rounded "
                        >
                          <svg className={`w-4 h-4`} viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M7.19922 10.0612V6.31116H10.9375V3.81116H7.19922V0.0611572H4.70703V3.81116H0.96875V6.31116H4.70703V10.0612H7.19922Z" fill="#93A84C" />
                          </svg>
                        </button>
                      ) }
                  </div>
                </button>
                {isAccordionFormationOpen && (
                  <div className={`px-4 text-gray-700 rounded-b-lg gap-2`}>
                    {(profile.cvLanguage === "fr" ? profile.formations : profile.formations_en).map((formation, index) => {
                      return (
                        <div key={formation.id} id={index}>
                          <FormationsAccordion formation={formation} formationsLength={profile.formations.length} index={index}
                            updateFormationsInfo={updateFormationsInfo}
                            updateFormationsType={updateFormationsType} deleteFormation={deleteFormation}
                            type={"update"} />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              {/* Compétences */}
              <div className={`rounded-lg w-full bg-[#EFF1E9]/50 border-2 border-[#CED6B1] pb-2 my-2`}>
                <button
                  onClick={() => setIsAccordionCompetenceOpen(!isAccordionCompetenceOpen)}
                  className={`w-full flex  items-center justify-between gap-x-4 px-4 pt-4 pb-2 text-left text-sm font-medium hover:bg-opacity-90 focus:outline-none rounded-t-lg ${isAccordionCompetenceOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
                >
                  <div className="flex items-center gap-x-2 ml-4">
                    <svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black" strokeWidth="1.8"
                        strokeLinecap="round" />
                      <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black" strokeWidth="1.8"
                        strokeLinecap="round" />
                    </svg>
                    <span className="font-semibold text-lg">{data.profile.sections.competences.placeholder}</span>
                  </div>
                </button>
                {isAccordionCompetenceOpen && (
                  <div className="px-6 mt-4 mb-2 w-full md:rounded-[35px]">
                    <fieldset>
                      <legend className="text-start text-chicago-700 font-semibold text-sm">
                        {TextData.profile.sections.competences.title}
                      </legend>
                      {profile.competences.length < 4 && (
                        <div className="flex flex-row flex-wrap my-1">

                          {/*
                @author Dorsaf Elhamedi
                *Utilisation du composant Select-React, intégrant la liste des compétences, avec la possibilité de rechercher un nom de compétence.
              */}
                          <Select
                            className="basic-single w-1/2 border border-neutral-300  rounded-md"
                            classNamePrefix="select"
                            defaultValue={
                              competenceOptions.length > 0 ? "Select Competence" : null
                            }
                            isSearchable={isSearchable}
                            name="color"
                            onChange={handleSelectCompetenceChange}
                            options={competenceOptions.filter(
                              (option) => !profile.competences.find((element) => element._id === option.value)
                            )}
                            styles={{
                              control: (provided, state) => ({
                                ...provided,
                                paddingTop: "2px",
                                paddingBottom: "2px",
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
                      )}

                      <div className="bg-white mt-2 px-4 py-2 h-40 rounded">
                        <div className="text-start py-1 text-chicago-700">{TextData.profile.sections.competences.selectedLabel}</div>
                        <div className="flex flex-row flex-wrap gap-2">
                          {(competences && competences.length > 0) && profile.competences.map((competence, index) => {
                            return (
                              <div className="flex items-center bg-chicago-100 h-8 rounded px-1" key={index}>
                                <p
                                  id="competence"
                                  className=""
                                >
                                  {profile.cvLanguage === 'fr' ? competence.competenceName : competence.competenceName_en || competence.competenceName}
                                </p>
                                <button
                                  style={{ zIndex: 0 }}
                                  className="px-2 "
                                  type="button"
                                  id="suppcomp"
                                  onClick={(e) => deleteCompetence(e, index)}
                                >
                                  <svg className={`w-4 h-6`} viewBox="0 0 10 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path
                                      d="M1.43707 10.875C1.43707 11.5625 1.99215 12.125 2.67059 12.125H7.60465C8.28309 12.125 8.83817 11.5625 8.83817 10.875V3.375H1.43707V10.875ZM9.45493 1.5H7.29627L6.67952 0.875H3.59572L2.97897 1.5H0.820312V2.75H9.45493V1.5Z"
                                      fill="#FF0000" />
                                  </svg>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </fieldset>
                  </div>
                )}
              </div>
            </div>
            {(eventType === "editing") && <button type="submit" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon onClick={handleSave} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
            {(eventType === "disabled") && <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
            {(eventType === "loading") && <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'><Loader size="15px" border="2px" color="#93a84c" /></button>}
            {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}
          </div>
          <FooterBase />
        </div>
      </div>
    </React.Fragment>
  );
};

export default UpdateProfileSkills;
