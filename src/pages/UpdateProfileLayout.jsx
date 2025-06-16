import React, { useEffect, useState } from "react";
import StepsProgressionBar from "../components/StepsProgressionBar";
import { useSelector, useDispatch } from "react-redux";
import TextData from "../static/fr.json";
import { ReactComponent as CameraIcon } from "../assets/SVGs/camera.svg";
import { ReactComponent as ContactIcon } from "../assets/SVGs/contact.svg";
import { ReactComponent as RocketIcon } from "../assets/SVGs/rocket.svg";
import { ReactComponent as LayersIcon } from "../assets/SVGs/layers.svg";
import { ReactComponent as BagIcon } from "../assets/SVGs/briefcase.svg";
import { Outlet, useNavigate } from "react-router-dom";
import Loader from "../components/Loader/Loader";
import {useRequest} from "../hooks/useRequest";
import axios from "axios";
import { profileActions } from "../Redux/profileReducer";
 
export const UpdateProfileContext = React.createContext();
 
/*
  @Author Baligh ZOGHLAMI
  !!! user can bypass steps
  TODO: require inputs and steps validations (don't let user 'bypass' steps)
*/
const UpdateProfileLayout = () => {
  const profile = useSelector((state) => state.profil);
  const history = useNavigate();
  const dispatch = useDispatch();
 
  // ??? Progression bar steps
  const steps = [
    {
      title: TextData.profile.steps.photoUpload,
      icon: CameraIcon,
    },
    {
      title: TextData.profile.steps.informations,
      icon: ContactIcon,
    },
    {
      title: TextData.profile.steps.skills,
      icon: RocketIcon,
    },
    {
      title: TextData.profile.steps.expertise,
      icon: BagIcon,
    },
    {
      title: TextData.profile.steps.experiences,
      icon: LayersIcon,
    },
  ];
  // ??? Index of currentStep
  const [currentStep, SetCurrentStep] = useState(1);
 
  // ??? useEffect to update browser history based on the current step index
  useEffect(() => {
    // ??? array of paths corresponding to update process steps
    const paths = [
      {
        stepIndex: 1,
        path: "/Profil/update/upload-photo",
      },
      {
        stepIndex: 2,
        path: "/Profil/update/infos",
      },
      {
        stepIndex: 3,
        path: "/Profil/update/skills",
      },
      {
        stepIndex: 4,
        path: "/Profil/update/expertise",
      },
      {
        stepIndex: 5,
        path: "/Profil/update/experience",
      },
    ];
    // ??? Find the path associated with the current step index
    const step = paths.find((element) => element.stepIndex === currentStep);
    // ??? Update the browser history with the found path or a default path = "/Profil/update" if not found
    history(step.path || "/Profil/update");
    //eslint-disable-next-line
  }, [currentStep]);
 
  const moveToNextStep = () => {
    SetCurrentStep((value) => (value + 1 <= 5 ? value + 1 : value));
  };
  const moveToPreviousStep = () => {
    SetCurrentStep((value) => (value - 1 >= 0 ? value - 1 : value));
  };
  /*
  ??? if image state is null the old image will appears in input
  !!! handle the case when there is no change in 'image' will be send to back-end with value images = null
  */
  const [image, setImage] = useState(null);
  //eslint-disable-next-line
  const {doRequest : UpdateProfileRequest , errors : UpdateProfileErrors, isLoading  } = useRequest({
    url : "/profil/update",
    method : "put",
    onSuccess : (data) => {
      history("/Profil");
    }
  })
 
  const [UpdateProfileIsLoading , setUpdateProfileIsLoading] = useState(false)
  // ??? Send a 'PUT' request to the server to update the profile
 
 
 
 
 
/**
 * @author Dorsaf Elhamedi
 * Vérification des champs obligatoires
 */
 const invalidFields = [];
 
const isAllValid = profile.expSignificatives.every((exp) => {
  const isEmployeurValid = exp.employeur.trim() !== "";
  const isExpFromperiodeValid = exp.expperiode.from !== null;
  const isExpToperiodeValid = exp.expperiode.to !== null;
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
    const isPjtFromperiodeValid =  projet.pjtperiode.from !== null;
    const isPjtToperiodeValid = projet.pjtperiode.to !== null;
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
 
  return invalidFields.length === 0 && areProjetAttributesValid
});
 
 
const handleSubmit = async (e) => {
  e.preventDefault();
  setUpdateProfileIsLoading(true)
    // ??? indicates that the submission is in progress
    // if image is not null upload it to cloudinary and get the url
    if(image){
      const present_key = "ofsk47h8";
      const cloudinary_name = "dcyj0xez9";
      const cloudinary_data = new FormData();  
      cloudinary_data.append('file', image);
      cloudinary_data.append('upload_preset', present_key);
      cloudinary_data.append('folder', 'teamwill/profils');
      //enregistrer l'image dans cloudinary et retourner l'url
      axios.post(`https://api.cloudinary.com/v1_1/${cloudinary_name}/image/upload/`,cloudinary_data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )
      .then(async( cloudinaryResponse)=>{
        const cloudinaryData = cloudinaryResponse.data;
        const cloudinaryUrl = cloudinaryData.secure_url;
        dispatch(profileActions.updateImage( {value : cloudinaryUrl} ));
        await UpdateProfileRequest( {...profile,image:cloudinaryUrl} );
        history("/profil")
      }).catch(()=>setUpdateProfileIsLoading(false))
    }
    else {
      await UpdateProfileRequest(profile );
      setUpdateProfileIsLoading(false)
      history("/profil")
    }
  };
  return (
    <div className="min-h-full w-full flex items-center md:py-10 py-5 justify-center">
      <div className="md:py-7 py-3 md:px-10 px-5 flex flex-col items-center justify-center md:rounded-md bg-white w-full shadow-lg shadow-neutral-300 md:w-11/12 lg:w-9/12 xl:w-8/12 min-h-[90dvh] 2xl:min-h-[70dvh] xl:min-h-[85dvh] lg:min-h-[80dvh] max-w-[1000px]">
        <StepsProgressionBar steps={steps} currentStepIndex={currentStep} />
        <div className="flex flex-col justify-center items-center xl:w-9/12 sm:w-10/12 w-full flex-1 py-5 mb-3">
          <UpdateProfileContext.Provider value={{ image, setImage }}>
            <Outlet />
          </UpdateProfileContext.Provider>
        </div>
        <div className="flex md:flex-row flex-col-reverse items-center md:space-x-8 md:w-fit sm:w-10/12 w-full md:ml-auto mt-auto">
          {currentStep !== 1 && (
            <button
              disabled={UpdateProfileIsLoading}
              className="flex items-center space-x-3 md:mt-0 mt-3"
            >
              <p
                onClick={moveToPreviousStep}
                className="text-neutral-500 text-sm font-semibold hover:underline"
              >
                {TextData.profile.btnBack}
              </p>
            </button>
          )}
        {currentStep !== steps?.length && (
  <button
    onClick={moveToNextStep}
    className="lg:duration-300 rounded-md md:px-6 md:w-fit w-full py-2 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 bg-greenTW lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-contents cursor-pointer"
  >
    <p className="text-white text-sm font-semibold">
      {TextData.profile.btnSuivant}
    </p>
  </button>
)}
{currentStep === steps?.length && isAllValid  ?(
  <button
    disabled={UpdateProfileIsLoading}
    onClick={handleSubmit}
    className="lg:duration-300 rounded-md flex items-center justify-center md:px-6 md:w-fit w-full py-2 lg:delay-75 lg:enabled:hover:shadow-lg lg:enabled:hover:shadow-greenTW/80 bg-greenTW lg:enabled:hover:-translate-y-2 lg:enabled:hover:scale-105 lg:enabled:will-change-contents cursor-pointer"
  >
    {!UpdateProfileIsLoading ? (
      <p className="text-white text-sm font-semibold">
        {TextData.profile.btnSave}
      </p>
    ) : (
      <Loader border="3px" size="20px" color="white" />
    )}
  </button>
):(null)}
 
{currentStep === steps?.length && !isAllValid  ?
( <button
  disabled
  onClick={handleSubmit}
  className="lg:duration-300 rounded-md flex items-center justify-center md:px-6 md:w-fit w-full py-2 lg:delay-75 lg:enabled:hover:shadow-lg lg:enabled:hover:shadow-slate-500 bg-slate-500 lg:enabled:hover:-translate-y-2 lg:enabled:hover:scale-105 lg:enabled:will-change-contents cursor-pointer"
>
  {!UpdateProfileIsLoading ? (
    <p className="text-white text-sm font-semibold">
      {TextData.profile.btnSave}
    </p>
  ) : (
    <Loader border="3px" size="20px" color="white" />
  )}
</button>):(null)}
 
 
 
        </div>
      </div>
      {UpdateProfileErrors}
    </div>
  );
};
 
export default UpdateProfileLayout;