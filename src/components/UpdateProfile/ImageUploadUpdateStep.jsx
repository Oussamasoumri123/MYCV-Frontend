import React, { useEffect, useRef, useState } from "react";
import { ReactComponent as PhotoIcon } from "./../../assets/SVGs/camera.svg";
import { useDispatch, useSelector } from "react-redux";
import { convertImageToBase64 } from "../../utils/FileMethodes";
import TextData from "../../static/fr.json";
import { profileActions } from "../../Redux/profileReducer";
import { ReactComponent as CheckIcon } from "./../../assets/SVGs/check.svg"
import { ReactComponent as EditIcon } from "./../../assets/SVGs/edit.svg"
import { ReactComponent as CancelIcon } from "./../../assets/SVGs/cancel.svg"
import { ReactComponent as PersonIcon } from "./../../assets/SVGs/person.svg";

import Loader from "../Loader/Loader";
import axios from "axios"
import { useRequest } from "../../hooks/useRequest";
// @Author Baligh ZOGHLAMI
const ImageUploadUpdateStep = ({ initialImage }) => { // initial is image src or null
  // ??? Context defined in ProfileUpdateLayout page
  const [image, setImage] = useState(initialImage)
  const imageInput = useRef(null);
  const [isChanged, setIsChanged] = useState(false)
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.profil);
  const [isLoading, setIsLoading] = useState(false)
  /*
  ??? remove photo from input and image state
  */
  const removeImage = () => {
    imageInput.current.value = "";
    setImage(null);
  };
  useEffect(() => {
    if (image !== initialImage) setIsChanged(true)
  }, [image])

  //??? used to display file type error message
  const [imageErrorType, setImageErrorType] = useState(false);
  /*
  ??? update photo state 
  */
  const handlePhotoChangeUpdate = (e) => {
    // ??? file selected
    if (imageInput.current.value !== "") {
      convertImageToBase64(imageInput.current.files[0], (base64String) => {
        // ??? if 'base64String === false' display image type error and remove photo
        if (!base64String) {
          setImageErrorType(true);
          removeImage();
        } else {
          // ??? base64String is not empty so remove old error messages
          setImageErrorType(false);
          const supportedType = [ "image/jpg", "image/jpeg"];
          if (supportedType.includes(imageInput.current.files[0].type)) {
            setImage(base64String);
          } else {
            // ??? display image type error and remove photo
            setImageErrorType(true);
            removeImage();
          }
        }
      });
    } else {
      // ??? no file selected => remove type error and reset image value to null
      setImageErrorType(false);
      setImage(null);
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
  const { doRequest } = useRequest({
    url: "/profil/update",
    method: "put"
  })
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true)
    // ??? indicates that the submission is in progress
    // if image is not null upload it to cloudinary and get the url
    if (image) {
      const present_key = "ofsk47h8";
      const cloudinary_name = "dcyj0xez9";
      const cloudinary_data = new FormData();
      cloudinary_data.append('file', image);
      cloudinary_data.append('upload_preset', present_key);
      cloudinary_data.append('folder', 'teamwill/profils');
      //enregistrer l'image dans cloudinary et retourner l'url
      axios.post(`https://api.cloudinary.com/v1_1/${cloudinary_name}/image/upload/`, cloudinary_data,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )
        .then(async (cloudinaryResponse) => {
          const cloudinaryData = cloudinaryResponse.data;
          const cloudinaryUrl = cloudinaryData.secure_url;
          // await doRequest({ ...profile, images: cloudinaryUrl });
          dispatch(profileActions.updateImage({ value: cloudinaryUrl }));
          setIsChanged(false)
          setIsLoading(false)
        }).catch(() => setIsLoading(false))
    }
    else {
      // await doRequest({ ...profile, images: null });
      setIsLoading(false)
      dispatch(profileActions.updateImage({ value: null }));
      setIsChanged(false)
    }
  };
  
  useEffect(
    () => {
      if ( image === initialImage) {
        return
      }
      setIsLoading(true)
      // ??? indicates that the submission is in progress
      // if image is not null upload it to cloudinary and get the url
      if (image ) {
        const present_key = "ofsk47h8";
        const cloudinary_name = "dcyj0xez9";
        const cloudinary_data = new FormData();
        cloudinary_data.append('file', image);
        cloudinary_data.append('upload_preset', present_key);
        cloudinary_data.append('folder', 'teamwill/profils');
        //enregistrer l'image dans cloudinary et retourner l'url
        axios.post(`https://api.cloudinary.com/v1_1/${cloudinary_name}/image/upload/`, cloudinary_data,
            {
              headers: {
                'Content-Type': 'multipart/form-data',
              },
            }
        )
            .then(async (cloudinaryResponse) => {
              const cloudinaryData = cloudinaryResponse.data;
              const cloudinaryUrl = cloudinaryData.secure_url;
              // await doRequest({ ...profile, images: cloudinaryUrl });
              dispatch(profileActions.updateImage({ value: cloudinaryUrl }));
              setIsChanged(false)
              setIsLoading(false)
            }).catch(() => setIsLoading(false))
      }
      else {
        // await doRequest({ ...profile, images: null });
        setIsLoading(false)
        dispatch(profileActions.updateImage({ value: null }));
        setIsChanged(false)
      }
    } , [image] )

  const resetImage = () => {
    setImage(initialImage)
    setImageErrorType(null)
    setIsChanged(false)
  }
  return (
    <>
      <div
        className={`flex md:max-w-none max-w-[250px] items-center justify-center relative w-8/12 border-greenTW border-dashed sm:w-2/5 lg:w-1/2 xl:w-2/6 [aspect-ratio:1] rounded-lg ${!(image) ? "border-2" : ""
          }`}
      >
        {(!(image) && (
          <div
            onClick={() => imageInput.current.click()}
            className="w-full h-full flex cursor-pointer items-center justify-center bg-[#E4E6EF] pt-2 pb-10"
          >
            {/*<button type="button" className="absolute -top-2 -right-2"><AskIcon onClick={resetJoyride} className="fill-greenTW [aspect-ratio:1] w-[35px]" /></button>*/}
            <PersonIcon className="w-32 h-32 fill-black" />
          </div>
        )) || (
            <React.Fragment>
              <img
                src={image}
                className="w-full rounded-full [aspect-ratio:1] "
                alt="profile"
              />
              <div className="absolute z-40 right-[5%] bottom-[5%]">
                <div
                  onClick={togglePhotoUploadOptions}
                  className="cursor-pointer rounded-full p-1.5 bg-greenTW"
                >
                  {(!isLoading) ?  <PhotoIcon className="w-7 h-7 fill-white" /> : <Loader className="w-7 h-7 fill-white p-1" color="white" size="16px" border="3px" />}
                </div>
                <div className="hidden w-44 overflow-hidden divide-y divide-neutral-200 flex-col absolute bg-white rounded-md top-full right-[75%] drop-shadow-xl border border-neutral-200">
                  <label
                    htmlFor="pdp"
                    className="text-sm hover:bg-neutral-200 bg-white h-8 flex items-center cursor-pointer justify-center"
                  >
                    {TextData.profile.profileImage.btnChangeImage}
                  </label>
                  {(image) && (
                    <div
                      onClick={removeImage}
                      className="text-sm text-red-500 h-8 flex items-center cursor-pointer justify-center hover:bg-red-100"
                    >
                      {TextData.profile.profileImage.btnRemoveImage}
                    </div>
                  )}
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
        {(!imageErrorType && isChanged) &&
          <>
           {/*<div className="absolute right-1 bottom-1  flex items-center space-x-3">*/}
            <button disabled={isLoading} onClick={handleSubmit} className="absolute right-1 bottom-1 disabled:hover:bg-greenTW  bg-white space-x-1 p-0.5  text-greenTW rounded-md transition duration-300 ease-in-out transform enabled:hover:bg-greenTW hover:text-greenTW flex items-center justify-center group">
              {(!isLoading) && <>
                  <EditIcon className="fill-greenTW group-hover:fill-white transition duration-300 ease-in-out" />
                </> ||
                (<Loader color="white" size="15px" border="3px" />)}
            </button>
            <button disabled={isLoading} onClick={resetImage} className="absolute right-1 top-1 flex items-center justify-center p-0.5 rounded-md transition duration-300 ease-in-out transform hover:bg-red-500  group">
              <CancelIcon className="h-6 w-6 fill-red-500 group-hover:fill-white transition duration-300 ease-in-out" />
            </button>
            {/*</div>*/}
          </>
        }
      </div>
      {imageErrorType && (
        <div className="bg-red-200 py-1 mt-2 mb-1 px-2 rounded-md flex items-center">
          <i className="fa fa-times mr-2 text-red-500" aria-hidden="true"></i>
          <p className="text-red-500">
            {TextData.profile.profileImage.ImageTypeErrorMessage}
          </p>
        </div>
      )}
      {/*{(!imageErrorType && isChanged) &&*/}
      {/*  <div className="flex items-center space-x-3 mt-5 mb-3 z-0">*/}
      {/*    <button disabled={isLoading} onClick={handleSubmit} className="disabled:hover:bg-greenTW w-24  bg-greenTW space-x-1 px-3  text-white  h-10 rounded-md transition duration-300 ease-in-out transform enabled:hover:bg-white border-transparent border enabled:hover:border-greenTW hover:text-greenTW flex items-center justify-center group">*/}
      {/*      {(!isLoading) && <>*/}
      {/*        <CheckIcon className="h-5 w-5 fill-white group-hover:fill-greenTW transition duration-300 ease-in-out" />*/}
      {/*        <p>Valider</p>*/}
      {/*      </> ||*/}
      {/*        (<Loader color="white" size="15px" border="3px" />)}*/}
      {/*    </button>*/}
      {/*    <button disabled={isLoading} onClick={resetImage} className="flex items-center justify-center border-red-500 w-10 h-10 py-1.5 rounded-md transition duration-300 ease-in-out transform hover:bg-red-500 border group">*/}
      {/*      <CancelIcon className="h-6 w-6 fill-red-500 group-hover:fill-white transition duration-300 ease-in-out" />*/}
      {/*    </button>*/}
      {/*  </div>}*/}
    </>
  );
};

export default ImageUploadUpdateStep;
