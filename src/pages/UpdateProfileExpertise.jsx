import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useState } from "react";
import { getPostesByPosteName } from "../Redux/posteByNameReducer";
import ExpertiseMetier from "../components/expertiseMetierSearch";
import ExpertiseLogicielle from "../components/expertiseLogicilleSearch";
import ExpertiseTechnique from "../components/expertiseTechniqueSearch";
import { useNavigate } from "react-router-dom";
import { useRequest } from "../hooks/useRequest";
import { ReactComponent as EditIcon } from "./../assets/SVGs/pencil.svg";
import { ReactComponent as CheckIcon } from "./../assets/SVGs/check.svg"
import Loader from "../components/Loader/Loader";
import Sidebar from "../components/SideBar";
import FooterBase from "../components/FooterBase";

/**
 * @author Oussama EL BENNEY
 */
const UpdateProfileExpertise = () => {
  const dispatch = useDispatch();
  const history = useNavigate();
  const profile = useSelector((state) => state.profil);
  //eslint-disable-next-line
  const { value: postesByName, loading: loadingByName, error: errorByName } = useSelector((state) => state.posteByName);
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
    if (isValid) {
      setEventType("loading")
      await UpdateProfileRequest(profile);
      setEventType("disabled");
    }
  };

  const [expertisesLogicielles, setExpertisesLogicielle] = useState([]);
  const [expertisesTechniques, setExpertisesTechniques] = useState([]);
  const [expertisesMetiers, setExpertisesMetiers] = useState([]);

  const { doRequest: fetchPosteByPosteID, errors } = useRequest({
    url: `http://localhost:443/api/poste/getPoste/${profile.poste?._id}`,
    method: 'get',
    onSuccess: (data) => {
      if (data?.poste) {
        setExpertisesLogicielle(data.poste.expertisesLogicielles || [])
        setExpertisesMetiers(data.poste.expertisesMetiers || [])
        setExpertisesTechniques(data.poste.expertisesTechniques || [])
      }
    },
    onError: (error) => {
      console.error('Error while fetching postes:', error);
    },
  });
  useEffect(() => {
    if (profile.poste) fetchPosteByPosteID()
  }, []);


  return (
    <React.Fragment>
      <div className="grid grid-cols-6 flex-1">
        <div className="col-span-1 ">
          <Sidebar />
        </div>
        <div className="col-span-5 bg-[#F8F8F8] p-8 ">
          <div className="relative bg-white h-[calc(100%-6rem)] box-border px-6 py-4 md:rounded-xl md:shadow-sm shadow-neutral-50 items-start w-full">
            <div className="bg-white px-6  py-4 md:rounded-xl w-full grid grid-cols-2 gap-x-4">
              {/**
                   * @author Dorsaf Elhamedi
                   * Appel des composants CompetenceSearch, ExpertiseMetier, ExpertiseLogicielle et ExpertiseTechnique en envoyant la liste correspondante à chacun comme props.
                   */}
              {/*Expertise Metiers */}
              <ExpertiseMetier expertiseMetier={expertisesMetiers} type={"update"} />
              {/*Expertise Logicielles */}
              <ExpertiseLogicielle expertiseLogicielle={expertisesLogicielles} type={"update"} />
              {/*Expertise Techniques */}
              <ExpertiseTechnique expertiseTechnique={expertisesTechniques} type={"update"} />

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

export default UpdateProfileExpertise;
