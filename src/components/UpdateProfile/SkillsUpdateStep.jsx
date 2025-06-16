import React from "react";
import TextData from "../../static/fr.json";
import data from "../../static/fr.json";
import { useDispatch, useSelector } from "react-redux";
import { profileActions } from "../../Redux/profileReducer";
import CompetenceSearch from "../competenceSearch";
import { useState } from "react";
import { useEffect } from "react";
import { getPostesByPosteName } from "../../Redux/posteByNameReducer";
import { ReactComponent as EditIcon } from "./../../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../../assets/SVGs/check.svg"
import Loader from "../Loader/Loader";
import { useNavigate } from "react-router-dom";
import { useRequest } from "../../hooks/useRequest";
/**
 * @author Oussama EL BENNEY
 */
const SkillsUpdateStep = () => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  const [eventType, setEventType] = useState("disabled");
  const [isValid, setIsValid] = useState(true)
  const [errorMessage, setErrorMessage] = useState("");
  //eslint-disable-next-line
  const { value: postesByName, loading: loadingByName, error: errorByName, } = useSelector((state) => state.posteByName);

  /**
   * @author Dorsaf Elhamedi
   * Récupération du poste à partir du nom de poste sélectionné.
   */
  useEffect(() => {
    const posteName = profile.poste?.name;
    if (posteName !== "") {
      dispatch(getPostesByPosteName(posteName));
    }
  }, [profile.poste?.name, dispatch]);

  const [competenceNames, setCompetenceNames] = useState([]);

  /**
   * @author Dorsaf Elhamedi
   * Création des listes contenant les noms des compétences et d'expertises associées à ce poste.
   */
  useEffect(() => {
    if (postesByName && postesByName.competences) {
      const listcompetenceNames = postesByName.competences.map(
        (competence) => competence.competenceName
      );
      setCompetenceNames(listcompetenceNames);
    }
  }, [postesByName]);
  const { doRequest: UpdateProfileRequest, errors: UpdateProfileErrors, isLoading } = useRequest({
    url: "/profil/update",
    method: "put",
    onSuccess: (data) => {
      history("/Profil");
    }
  })

  //formations
  const addFormation = (e) => {
    e.preventDefault();
    dispatch(profileActions.addFormation());
  };

  const updateFormationsType = (e, index) => {
    dispatch(
      profileActions.updateFormationsType({
        index,
        value: e.target.value,
      })
    );
  };

  const updateFormationsInfo = (e, index) => {
    dispatch(
      profileActions.updateFormations({
        index,
        value: e.target.value,
      })
    );
  };

  const deleteFormation = (e, index) => {
    e.preventDefault();
    dispatch(profileActions.deleteFormation({ index }));
  };
  const handleSave = async (event) => {
    event.preventDefault()
    if (isValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile);
      setEventType("disabled");
    }
  };

  return (
    <React.Fragment>
      <div className="relative bg-white box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
        {eventType !== "editing" ?
          <>
            <div className="bg-white px-6  py-4 md:rounded-xl w-full ">
              <fieldset>
                <legend className="mb-4 text-2xl font-semibold text-start">
                  {data.profile.sections.formations.title}
                </legend>
              </fieldset>
              {profile.formations?.map((formation, index) => {
                return (
                  <div key={index}>
                    <div className="grid grid-cols-5">
                      <div className="col-span-4 flex lg:justify-between lg:gap-12 gap-4 mb-3">
                        <select
                          className="w-1/2 lg:w-1/2 px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                          id="type"
                          value={formation.type || ""}
                          readOnly
                        >
                          <option selected>
                            {" "}
                            {TextData.profile.sections.formations.typeLabel}
                          </option>
                          <option
                            value={
                              TextData.profile.selectOptions.formationTypes.highSch
                            }
                          >
                            {" "}
                            {TextData.profile.selectOptions.formationTypes.highSch}
                          </option>
                          <option
                            value={
                              TextData.profile.selectOptions.formationTypes.bachelor
                            }
                          >
                            {" "}
                            {TextData.profile.selectOptions.formationTypes.bachelor}
                          </option>
                          <option
                            value={
                              TextData.profile.selectOptions.formationTypes.master
                            }
                          >
                            {" "}
                            {TextData.profile.selectOptions.formationTypes.master}
                          </option>
                          <option
                            value={
                              TextData.profile.selectOptions.formationTypes
                                .engineering
                            }
                          >
                            {" "}
                            {
                              TextData.profile.selectOptions.formationTypes
                                .engineering
                            }
                          </option>
                          <option
                            value={
                              TextData.profile.selectOptions.formationTypes
                                .doctorate
                            }
                          >
                            {" "}
                            {
                              TextData.profile.selectOptions.formationTypes
                                .doctorate
                            }
                          </option>
                        </select>
                        <input
                          type="text"
                          className="w-1/2 lg:w-1/2 px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                          id="libelle"
                          name="libelle"
                          label={TextData.profile.sections.formations.LI}
                          placeholder={
                            TextData.profile.sections.formations
                              .libellePlaceholder +
                            (index + 1)
                          }
                          value={formation.libelle || ""}
                          readOnly
                        />
                      </div>
                    </div>
                  </div>
                );
              })}

              {/*Compétences */}
              <div className="bg-white  py-4 md:rounded-xl w-full ">
                <fieldset>
                  <legend className="mb-4 text-2xl font-semibold text-start">
                    {data.profile.sections.competences.title}
                  </legend>
                  <div className="flex flex-row flex-wrap">
                    {profile.competences?.map((competence, index) => {
                      return (
                        <div
                          className="flex items-center  mb-3 w-2/3 lg:w-1/3"
                          key={index}
                        >
                          <input
                            type="text"
                            id="competence"
                            className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1 ml-1"
                            placeholder={
                              TextData.profile.sections.competences.placeholder +
                              (index + 1)
                            }
                            aria-label={
                              TextData.profile.sections.competences.placeholder +
                              (index + 1)
                            }
                            aria-describedby="suppcomp addcomp"
                            readOnly
                            value={competence || ""}
                          />
                        </div>
                      );
                    })}
                  </div>
                </fieldset>
              </div>
            </div>
          </>
          :
          <div className="bg-white px-6  py-4 md:rounded-xl w-full ">
            {/* Formations */}
            <fieldset>
              <legend className="mb-4 text-2xl font-semibold text-left">
                {data.profile.sections.formations.title}
              </legend>
            </fieldset>
            {profile.formations.map((formation, index) => {
              return (
                <div key={index}>
                  <div className="grid grid-cols-5">
                    <div className="col-span-4 flex lg:justify-between lg:gap-12 gap-4 mb-3">
                      <select
                        className="w-1/2 lg:w-1/2 px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                        id="type"
                        value={formation.type}
                        onChange={(e) => {
                          console.log(e);
                          updateFormationsType(e, index);
                        }}
                        required
                      >
                        <option selected>
                          {" "}
                          {TextData.profile.sections.formations.typeLabel}
                        </option>
                        <option
                          value={
                            TextData.profile.selectOptions.formationTypes.highSch
                          }
                        >
                          {" "}
                          {TextData.profile.selectOptions.formationTypes.highSch}
                        </option>
                        <option
                          value={
                            TextData.profile.selectOptions.formationTypes.bachelor
                          }
                        >
                          {" "}
                          {TextData.profile.selectOptions.formationTypes.bachelor}
                        </option>
                        <option
                          value={
                            TextData.profile.selectOptions.formationTypes.master
                          }
                        >
                          {" "}
                          {TextData.profile.selectOptions.formationTypes.master}
                        </option>
                        <option
                          value={
                            TextData.profile.selectOptions.formationTypes
                              .engineering
                          }
                        >
                          {" "}
                          {
                            TextData.profile.selectOptions.formationTypes
                              .engineering
                          }
                        </option>
                        <option
                          value={
                            TextData.profile.selectOptions.formationTypes.doctorate
                          }
                        >
                          {" "}
                          {TextData.profile.selectOptions.formationTypes.doctorate}
                        </option>
                      </select>
                      <input
                        type="text"
                        className="w-1/2 lg:w-1/2 px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                        id="libelle"
                        name="libelle"
                        label={TextData.profile.sections.formations.LI}
                        placeholder={
                          TextData.profile.sections.formations.libellePlaceholder +
                          (index + 1)
                        }
                        value={formation.libelle}
                        onChange={(e) => updateFormationsInfo(e, index)}
                        required
                      />
                    </div>
                    <div className="col-span-1 flex justify-start ">
                      {profile.formations.length > 1 ? (
                        <button
                          onClick={(e) => deleteFormation(e, index)}
                          type="button"
                          className="bg-rose-500 hover:bg-rose-700 text-white font-bold py-1 px-3 rounded mb-3 ml-2"
                        >
                          <i className={TextData.profile.buttons.delete.icon}></i>
                        </button>
                      ) : (
                        ""
                      )}
                      {index === profile.formations.length - 1 &&
                        profile.formations.length < 3 ? (
                        <button
                          onClick={addFormation}
                          type="button"
                          className="bg-greenTW hover:bg-greenTW text-white font-bold py-1 px-3 rounded mb-3 ml-2"
                        >
                          <i className={TextData.profile.buttons.add.icon}></i>
                        </button>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Compétences */}
            <CompetenceSearch competences={competenceNames} />
          </div>

        }
        {(eventType === "editing") && <button type="submit" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><CheckIcon onClick={handleSave} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
        {(eventType === "disabled") && <button type="button" className='right-4 bottom-4 absolute hover:bg-greenTW/20 p-1 rounded'><EditIcon onClick={() => setEventType("editing")} className="h-5 w-5 fill-neutral-500 hover:fill-greenTW duration-200 cursor-pointer" /></button>}
        {(eventType === "loading") && <button type="button" className='absolute bottom-4 right-4 hover:bg-greenTW/20 p-1 rounded'><Loader size="15px" border="2px" color="#93a84c" /></button>}
        {(!isValid && eventType === "editing") && <p className='text-xs absolute -bottom-4 left-1 text-red-500 text-left w-full'>{errorMessage}</p>}
      </div>
    </React.Fragment>
  );
};

export default SkillsUpdateStep;
