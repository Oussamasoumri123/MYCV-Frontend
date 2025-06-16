import { connect, useDispatch } from "react-redux";
import "react-datepicker/dist/react-datepicker.css";
import React, { useRef } from "react";
import data from "../static/fr.json";
import TextData from "../static/fr.json";
import { useRequest } from "../hooks/useRequest";
import { ReactComponent as DeleteIcon } from "./../assets/SVGs/trash.svg";
import Loader from "./../components/Loader/Loader";
import { profileActions } from "./../Redux/profileReducer";
import { useNavigate } from "react-router-dom";
import EditableTelephoneNumberField from "../components/EditableTelephoneNumberField";
import InfoUpdateStep from "../components/UpdateProfile/InfoUpdateStep";
import SkillsUpdateStep from "../components/UpdateProfile/SkillsUpdateStep";
import ExpertiseUpdateStep from "../components/UpdateProfile/ExpertiseUpdateStep";
import ProjectsUpdateStep from "../components/UpdateProfile/ProjectsUpdateStep";
import ImageUploadUpdateStep from "../components/UpdateProfile/ImageUploadUpdateStep";
/**
 * @author Oussama EL BENNEY
 * Added update for each section
 */
function Cv({ user, profile }) {
  const dispatch = useDispatch();
  const history = useNavigate();
  //                P D F       G E N E R A T O R
  //eslint-disable-next-line
  const { doRequest: downloadPdfRequest,
  } = useRequest({
    url: `/pdfs/${user.email}`,
    method: "get",
    onSuccess: (data) => {
      const myPdfUrl = URL.createObjectURL(data);
      const link = document.createElement("a");
      link.href = myPdfUrl;
      link.download = `Teamwill CV - ${user.nom} ${user.prenom}.pdf`;

      // Trigger a click event on the link
      link.click();

      // Clean up the object URL
      URL.revokeObjectURL(myPdfUrl);
    },
    onError: (error) => {
      console.error("Error while downloading:", error);
    },
  });
  //eslint-disable-next-line
  const { doRequest: downloadPdfRequest2, errors: fetchPdfErrors2, isLoading2 } = useRequest({
    url: `/pdfsv2/${user.email}`,
    method: "get",
    onSuccess: (data) => {
      const myPdfUrl = URL.createObjectURL(data);
      const link = document.createElement("a");
      link.href = myPdfUrl;
      link.download = `Teamwill CV v2- ${user.nom} ${user.prenom}.pdf`;

      // Trigger a click event on the link
      link.click();

      // Clean up the object URL
      URL.revokeObjectURL(myPdfUrl);
    },
    onError: (error) => {
      console.error("Error while downloading:", error);
    },
  });


  const fetchPdf = async () => {
    // Call the doRequest function to fetch the PDF
    await downloadPdfRequest({ responseType: "blob" });
  };
  const fetchPdf2 = async () => {
    // Call the doRequest function to fetch the PDF
    await downloadPdfRequest2({ responseType: "blob" });
  };


  const fetchPdfAndPdf2 = async () => {
    await fetchPdf();
    await fetchPdf2();
  };

  /*
  @Author Baligh ZOGHLAMI
  */
  const deletePopup = useRef(null);
  const hideDeleteConfirmationUI = (e, force = false) => {
    const popupContainer = deletePopup.current.parentNode;
    if (force || !deletePopup.current.contains(e.target)) {
      popupContainer.classList.replace("flex", "hidden");
      document.removeEventListener("click", hideDeleteConfirmationUI);
    }
  };
  const displayDeleteConfirmationUI = (event) => {
    event.stopPropagation();
    const popupContainer = deletePopup.current.parentNode;
    popupContainer.classList.replace("hidden", "flex");
    document.addEventListener("click", hideDeleteConfirmationUI);
  };
  //eslint-disable-next-line no-unused-vars
  const { doRequest: deleteProfil, errors, isLoading: isDeleting,
  } = useRequest({
    method: "delete",
    url: `/profil/delete/${profile._id}`,
    onSuccess: () => {
      hideDeleteConfirmationUI(null, true);
      dispatch(profileActions.resetProfil());
      history("/profil/create");

    },
  });

  const confirmDeleteProfile = async (event) => {
    event.stopPropagation();
    await deleteProfil();
  };


  return (
    <div className="w-full md:w-10/12 lg:w-11/12 xl:w-11/12 mx-auto mt-12 flex flex-col items-center ">
      <div className="w-full flex flex-col lg:flex-row gap-10">
        {/*image*/}
        <div className="fixed hidden inset-0 justify-center z-50">
          <div
            ref={deletePopup}
            className="w-11/12 md:w-8/12 lg:w-5/12 xl:w-3/12 bg-white relative top-5 py-5 px-5 rounded-xl drop-shadow-xl h-fit flex flex-col items-center justify-center"
          >
            <img
              src="./icons/delete.png"
              className="h-20 w-20 mb-3"
              alt="delete"
            />
            <p className="font-bold text-neutral-600 text-xl w-full mb-5">
              {TextData.profile.deleteConfirmationUI.title}
            </p>
            <button
              disabled={isDeleting}
              onClick={confirmDeleteProfile}
              type="button"
              className="rounded-full px-1 bg-red-500 flex items-center justify-center hover:bg-red-600 duration-300 h-12 w-3/5 text-white mb-3"
            >
              {isDeleting ? (
                <Loader size="25px" border="3px" color="white" />
              ) : (
                TextData.profile.deleteConfirmationUI.btnDelete
              )}
            </button>
            <button
              type="button"
              className="text-neutral-500 hover:underline"
              onClick={(event) => hideDeleteConfirmationUI(event, true)}
            >
              {TextData.profile.deleteConfirmationUI.btnCancel}
            </button>
          </div>
        </div>
        <div className="bg-white lg:w-2/5 h-min flex flex-col items-center gap-2 md:rounded-xl md:shadow-sm shadow-neutral-50 p-6 relative lg:sticky lg:top-10">
          <button
            type="button"
            onClick={displayDeleteConfirmationUI}
            className="absolute top-3 right-5"
          >
            <DeleteIcon className="h-7 w-7 fill-red-500 hover:scale-110 duration-200 delay-75 cursor-pointer" />
          </button>
          <ImageUploadUpdateStep initialImage={profile.images} />
          <div className="flex flex-col w-full">
            <h1 className="font-semibold text-2xl lg:text-4xl sm:w-11/12 mx-auto break-words">
              {user.prenom} {user.nom}
            </h1>

            <div className="flex flex-col sm:w-9/12 mx-auto">
              <h4 className="font-semibold mt-3 text-neutral-600 md:text-lg text-left break-words">
                {user.email}
              </h4>
              <EditableTelephoneNumberField country={user.pays} initialValue={user.telephone} />
            </div>
            <div className="flex flex-row gap-2 md:mt-10 mt-5 justify-center flex-wrap">

              <button
                type="button"
                className="md:px-4 px-2 md:py-2 py-1 rounded-full bg-greenTW text-white transition duration-300 ease-in-out transform hover:bg-white border-transparent border hover:border-greenTW hover:text-greenTW"
                onClick={() => history("/profil/preview")}
              >
                {" "}
                {data.resume.button.download}
              </button>

            </div>
          </div>
        </div>


        <div
          className="flex flex-col gap-y-5 lg:w-2/3 w-full"
        >
          {/*A propos moi */}
          <InfoUpdateStep></InfoUpdateStep>
          {/*Formations */}
          <SkillsUpdateStep></SkillsUpdateStep>
          {/*Expertise */}
          <ExpertiseUpdateStep></ExpertiseUpdateStep>
          {/*Expériences Significatives */}
          <ProjectsUpdateStep></ProjectsUpdateStep>
        </div>
      </div>
    </div>
  );
}
const mapStateToProps = (state) => {
  return {
    user: state.auth.user,
    profile: state.profil
  };
};
export default connect(mapStateToProps)(Cv);
