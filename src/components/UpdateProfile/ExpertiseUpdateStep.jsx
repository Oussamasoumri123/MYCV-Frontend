import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useState } from "react";
import { getPostesByPosteName } from "../../Redux/posteByNameReducer";
import ExpertiseMetier from "../expertiseMetierSearch";
import ExpertiseLogicielle from "../expertiseLogicilleSearch";
import ExpertiseTechnique from "../expertiseTechniqueSearch";
import { useNavigate } from "react-router-dom";
import { useRequest } from "../../hooks/useRequest";
import { ReactComponent as EditIcon } from "./../../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../../assets/SVGs/check.svg"
import TextData from "../../static/fr.json";
import Loader from "../Loader/Loader";

/**
 * @author Oussama EL BENNEY
 */
const ExpertiseUpdateStep = () => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  //eslint-disable-next-line
  const { value: postesByName, loading: loadingByName, error: errorByName } = useSelector((state) => state.posteByName);
  const [eventType, setEventType] = useState("disabled");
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
    if (isValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile);
      setEventType("disabled");
    }
  };

  /**
       * @author Dorsaf Elhamedi
       * Récupération du poste à partir du nom de poste sélectionné.
       */

  useEffect(() => {
    const posteName = profile.poste.name;
    if (posteName !== "") {
      dispatch(getPostesByPosteName(posteName));
    }
  }, [profile.poste.name, dispatch]);


  const [expertiseLogicielleName, setExpertiseLogicielleName] = useState([]);
  const [expertiseTechniqueName, setExpertiseTechniqueName] = useState([]);
  const [expertiseMetierName, setExpertiseMetierName] = useState([]);

  /**
   * @author Dorsaf Elhamedi
   * Création des listes contenant les noms des compétences et d'expertises associées à ce poste.
   */
  useEffect(() => {
    if (
      postesByName &&
      postesByName.expertisesLogicielles &&
      postesByName.expertisesTechniques &&
      postesByName.expertisesMetiers
    ) {

      const listExpertiseLogicielleNames = postesByName.expertisesLogicielles.map(
        (expertiseLogicielle) => expertiseLogicielle.expertiseName
      );
      setExpertiseLogicielleName(listExpertiseLogicielleNames);

      const listExpertiseTechniqueNames = postesByName.expertisesTechniques.map(
        (expertiseTechnique) => expertiseTechnique.expertiseName
      );
      setExpertiseTechniqueName(listExpertiseTechniqueNames);

      const listExpertiseMetierNames = postesByName.expertisesMetiers.map(
        (expertiseMetier) => expertiseMetier.expertiseName
      );
      setExpertiseMetierName(listExpertiseMetierNames);
    }
  }, [postesByName]);


  return (
    <React.Fragment>
      <div className="relative bg-white box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
        {eventType !== "editing" ?
          <div className="bg-white px-6  py-4 md:rounded-xl w-full ">
            {/*Expertise Metiers */}
            <div className=" mb-4 w-full">
              <fieldset>
                <legend className="lg:text-2xl text-lg font-semibold text-start">
                  {TextData.profile.sections.expMetiers.title}
                </legend>
                <div className="flex flex-row flex-wrap justify-start gap-x-5">
                  {profile.expMetiers?.map((expMetier, index) => {
                    return (
                      <div
                        className="w-full flex items-center mb-3 md:w-2/3 lg:w-1/3"
                        key={index}
                      >
                        <input
                          type="text"
                          id="expMetier"
                          className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1 ml-1"
                          placeholder={
                            TextData.profile.sections.expMetiers.placeholder +
                            (index + 1)
                          }
                          aria-label={
                            TextData.profile.sections.expMetiers.placeholder +
                            (index + 1)
                          }
                          aria-describedby="suppexpm addexpm"
                          readOnly
                          value={expMetier || ""}
                        />
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>
            {/*Expertise Logicielles */}
            <div className="mb-4] w-full">
              <fieldset>
                <legend className="mb-4 lg:text-2xl text-lg font-semibold text-start">
                  {TextData.profile.sections.expLogicielles.title}
                </legend>
                <div className="flex flex-row flex-wrap justify-start gap-x-5">
                  {profile.expLogicielles?.map((expLog, index) => {
                    return (
                      <div
                        className="flex items-center w-full mb-3 md:w-2/3 lg:w-1/3"
                        key={index}
                      >
                        <input
                          type="text"
                          id="expLog"
                          className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1 ml-1"
                          placeholder={
                            TextData.profile.sections.expLogicielles.placeholder +
                            (index + 1)
                          }
                          aria-label={
                            TextData.profile.sections.expLogicielles.placeholder +
                            (index + 1)
                          }
                          aria-describedby="suppexpl addexpl"
                          readOnly
                          value={expLog || ""}
                        />
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>
            {/*Expertise Techniques */}
            <div className="mb-4 w-full">
              <fieldset>
                <legend className="mb-4 lg:text-2xl text-lg font-semibold text-start">
                  {TextData.profile.sections.expTechniques.title}
                </legend>
                <div className="flex flex-row flex-wrap justify-start gap-x-5">
                  {profile.expTechniques?.map((expTec, index) => {
                    return (
                      <div
                        className="flex items-center w-full mb-3 md:w-2/3 lg:w-1/3"
                        key={index}
                      >
                        <input
                          type="text"
                          id="expTec"
                          className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1 ml-1"
                          placeholder={
                            TextData.profile.sections.expTechniques.placeholder +
                            (index + 1)
                          }
                          aria-label={
                            TextData.profile.sections.expTechniques.placeholder +
                            (index + 1)
                          }
                          aria-describedby="suppexpt addexpt"
                          readOnly
                          value={expTec || ""}
                        />
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
          :
          <div className="bg-white px-6  py-4 md:rounded-xl w-full ">

            {/**
             * @author Dorsaf Elhamedi
             * Appel des composants CompetenceSearch, ExpertiseMetier, ExpertiseLogicielle et ExpertiseTechnique en envoyant la liste correspondante à chacun comme props.
             */}
            {/*Expertise Metiers */}
            <ExpertiseMetier expertiseMetier={expertiseMetierName} />
            {/*Expertise Logicielles */}
            <ExpertiseLogicielle expertiseLogicielle={expertiseLogicielleName} />
            {/*Expertise Techniques */}
            <ExpertiseTechnique expertiseTechnique={expertiseTechniqueName} />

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

export default ExpertiseUpdateStep;
