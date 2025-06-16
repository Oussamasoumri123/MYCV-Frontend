import React, { useContext, useEffect, useRef, useState } from "react";
import { CreateProfileContext } from "../../pages/CreateProfileLayout";
import { ReactComponent as PhotoIcon } from "./../../assets/SVGs/camera.svg";
import { ReactComponent as PersonIcon } from "./../../assets/SVGs/person.svg";
import { convertImageToBase64 } from "../../utils/FileMethodes";
import TextData from "../../static/fr.json";
import { ReactComponent as AskIcon } from "./../../assets/SVGs/help.svg";
import { ReactComponent as AskBgIcon } from "./../../assets/SVGs/helpBg.svg";
import Joyride, { ACTIONS, EVENTS, STATUS } from 'react-joyride';
// @Author Baligh ZOGHLAMI
const ImageUploadStep = () => {
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  //??? Centralize formData in the main component
  const { formData, handleChangeFormData } = useContext(CreateProfileContext);
  // ??? used when user back to photo upload step
  useEffect(() => {
    if (formData?.image)
      convertImageToBase64(formData?.image, (base64String) => {
        if (base64String) setImage(base64String);
      });
      //eslint-disable-next-line
  }, []);

  const [image, setImage] = useState(null);
  const imageInput = useRef(null);

  /*
  ??? remove photo from input and the formData object
  */
  const removePhoto = () => {
    imageInput.current.value = "";
    setImage(null);
    handleChangeFormData("image", null);
  };
  /*
  ??? update photo state and in the formData object
  */

  const [imageErrorType, setImageErrorType] = useState(false);
  const handlePhotoChangeUpdate = (e) => {
    if (imageInput.current.value !== "") {
      convertImageToBase64(imageInput.current.files[0], (base64String) => {
        // ??? if 'base64String === false' display image type error and remove photo
        if (!base64String) {
          setImageErrorType(true);
          removePhoto();
        } else {
          // ??? base64String is not empty so remove old error messages
          setImageErrorType(false);
          const supportedType = [ "image/jpg", "image/jpeg"];
          if (supportedType.includes(imageInput.current.files[0].type)) {
            setImage(base64String);
            handleChangeFormData("image", imageInput.current.files[0]);
          } else {
            // ??? display image type error and remove photo
            handleChangeFormData("image", null);
            removePhoto();
            setImageErrorType(true)
          }
        }
      });
    } else {
      // ??? no file selected => remove type error and reset image value to null
      setImageErrorType(false);
      setImage(null);
      handleChangeFormData("image", null);
    }
  };

  /*
  ??? open photo upload options (remove photo ,change photo)
  */
  const togglePhotoUploadOptions = (e) => {
    const menu = e.currentTarget.parentNode.childNodes[1];
    if (menu) {
      menu.classList.replace("hidden", "flex");
      // ??? hide options when click on other place in Document
      const hideMenu = (docEvent) => {
        if (!e.target.parentNode.contains(docEvent.target)) {
          menu.classList.replace("flex", "hidden");
          document.removeEventListener("click", hideMenu);
        }
      };
      document.addEventListener("click", hideMenu);
    }
  };
  /**
 * @Author Anas Zaghouani
 * @Description Joyride interactive user guide for ImageStep
 */
  const joyrideSteps = [
    {
      target: '.joyride-image-upload',
      content: 'Etape 1: Veuillez importer votre photo au format JPEG',
      disableBeacon: true
    }
   
  ];
  useEffect(() => {
    const joyrideShownImage = localStorage.getItem('joyrideShownImage');
  
    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownImage) {
      setJoyrideRun(true);
  
      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownImage', 'true');
    }
    
  }, []);

  const resetJoyride = (e) => {
    e.stopPropagation()
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownImage', 'false');

    // Set joyrideRun state to true to trigger joyride on the next render
    setStepIndex(0);
    setJoyrideRun(true);
  };
  
  const handleJoyrideCallback = (data) => {
    const { action, type, status, index } = data;
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {
 
      // Update state to advance the tour
 
       setStepIndex( index + (action === ACTIONS.PREV ? -1 : 1)) ;
 
    }
 
    else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
 
      // Need to set our running state to false, so we can restart if we click start again.
 
      setJoyrideRun(false);
      setStepIndex(0);
 
    }
    
  };

  return (
    <div className="flex items-center flex-col flex-1 w-full justify-center">
       <Joyride
       key={`joyride_${joyrideRun}`}
        steps={joyrideSteps}
        run={joyrideRun}
        callback={handleJoyrideCallback}
        continuous
        locale={{ back: "Précédent", close: "Fermer", last: "Terminer", next: "Suivant", skip: "Passer" }}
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
        stepIndex ={stepIndex}
        

      />
      <div className="flex items-center justify-center mb-8 w-full gap-4">
        <div className="">
          <h3 className="font-bold md:text-lg text-lg">
            {TextData.profile.profileImage.title}
          </h3>
          <p className="text-neutral-400 text-sm">
            {TextData.profile.profileImage.description}
          </p>
        </div>
        <button type="button" className=""><AskBgIcon onClick={resetJoyride} className="w-8 h-8" /></button>
      </div>
      
      <div
        className={`flex md:max-w-none max-w-[250px] items-center justify-center relative w-8/12 border-greenTW border-dashed sm:w-2/5 lg:w-1/2 xl:w-2/6 [aspect-ratio:1] rounded-lg ${
          !image ? "border-2" : ""
        } joyride-image-upload`}
      >
        {(!image && (
          <div
            onClick={() => imageInput.current.click()}
            className="w-full h-full flex cursor-pointer items-center justify-center bg-[#E4E6EF]"
          >
            {/*<button type="button" className="absolute -top-2 -right-2"><AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" /></button>*/}
            <PersonIcon className="w-32 h-32 fill-black" />
          </div>
        )) || (
          <React.Fragment>
            <img
              src={image}
              className="[aspect-ratio:1] w-full rounded-full"
              alt="profile"
            />
            <div className="absolute right-[10%] bottom-[5%]">
              <div
                onClick={togglePhotoUploadOptions}
                className="cursor-pointer rounded-full p-1.5 bg-greenTW"
              >
                <PersonIcon className="w-7 h-7 fill-black" />
              </div>
              <div className="hidden w-44 overflow-hidden divide-y divide-neutral-200 flex-col absolute bg-white rounded-md top-full right-[75%] drop-shadow-xl border border-neutral-200">
                <label
                  htmlFor="pdp"
                  className="text-sm hover:bg-neutral-200 bg-white h-8 flex items-center cursor-pointer justify-center"
                >
                  {TextData.profile.profileImage.btnChangeImage}
                </label>
                <div
                  onClick={removePhoto}
                  className="text-sm text-red-500 h-8 flex items-center cursor-pointer justify-center hover:bg-red-100"
                >
                  {TextData.profile.profileImage.btnRemoveImage}
                </div>
              </div>
            </div>
          </React.Fragment>
        )}
        <input
          ref={imageInput}
          className="hidden"
          type="file"
          id="pdp"
          name="pdp"
          accept="image/png, image/jpeg, image/jpg"
          onChange={handlePhotoChangeUpdate}
        />
      </div>
      {imageErrorType && (
        <div className="bg-red-200 py-1 mt-5 px-2 rounded-md flex items-center">
          <i className="fa fa-times mr-2 text-red-500" aria-hidden="true"></i>
          <p className="text-red-500">
            {TextData.profile.profileImage.ImageTypeErrorMessage}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImageUploadStep;
