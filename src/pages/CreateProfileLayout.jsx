"use client"

import React, { useEffect, useState } from "react"
import StepsProgressionBar from "../components/StepsProgressionBar"
import { useSelector, useDispatch } from "react-redux"
import TextData from "../static/fr.json"
import { ReactComponent as CameraIcon } from "../assets/SVGs/camera.svg"
import { ReactComponent as ContactIcon } from "../assets/SVGs/contact.svg"
import { ReactComponent as RocketIcon } from "../assets/SVGs/rocket.svg"
import { ReactComponent as LayersIcon } from "../assets/SVGs/layers.svg"
import { ReactComponent as BagIcon } from "../assets/SVGs/briefcase.svg"
import { ReactComponent as GlobeIcon } from "../assets/SVGs/globe.svg"
import { Outlet, useNavigate } from "react-router-dom"
import Loader from "../components/Loader/Loader"
import { useRequest } from "../hooks/useRequest"
import axios from "axios"
import { profileActions } from "./../Redux/profileReducer"
import FooterBase from "../components/FooterBase"

export const CreateProfileContext = React.createContext()
/*
  @Author Baligh ZOGHLAMI
  TODO: require inputs and steps validations (don't let user 'bypass' steps)
*/

const CreateProfileLayout = () => {
  const profile = useSelector((state) => state.profil)
  const history = useNavigate()
  const dispatch = useDispatch()
  const userStore = useSelector((state) => state.auth)

  // ??? Progression bar steps
  const steps = [
    {
      title: TextData.profile.steps.Language,
      icon: GlobeIcon,
    },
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
  ]

  // ??? Index of currentStep
  const [currentStep, SetCurrentStep] = useState(1)

  // ??? useEffect to update browser history based on the current step index
  useEffect(() => {
    // ??? array of paths corresponding to update process steps
    const paths = [
      {
        stepIndex: 1,
        path: "/Profil/create/select-language",
      },
      {
        stepIndex: 2,
        path: "/Profil/create/upload-photo",
      },
      {
        stepIndex: 3,
        path: "/Profil/create/infos",
      },
      {
        stepIndex: 4,
        path: "/Profil/create/skills",
      },
      {
        stepIndex: 5,
        path: "/Profil/create/expertise",
      },
      {
        stepIndex: 6,
        path: "/Profil/create/experience",
      },
    ]

    // ??? Find the path associated with the current step index
    const step = paths.find((element) => element.stepIndex === currentStep)

    // ??? Update the browser history with the found path or a default path = "/Profil/update" if not found
    history(step.path || "/Profil/create")
    //eslint-disable-next-line
  }, [currentStep])

  const moveToNextStep = () => {
    SetCurrentStep((value) => (value + 1 <= 6 ? value + 1 : value))
  }

  const moveToPreviousStep = () => {
    SetCurrentStep((value) => (value - 1 >= 0 ? value - 1 : value))
  }

  //??? copie of redux profile structure used to centralize and hold data when move between steps
  const [formData, setFormData] = useState({
    hasProfil: false,
    _id: null,
    user: {
      _id: null,
      prenom: "",
      nom: "",
      pays: "",
      telephone: null,
      email: "",
    },
    poste: null,
    image: null,
    description: "",
    langues: { FR: false, IT: false, EN: false, DE: false, ES: false },
    formations: [{ type: "", libelle: "" }],
    formations_en: [{ type: "", libelle: "" }],
    expMetiers: [],
    expLogicielles: [],
    expTechniques: [],
    competences: [],
    expSignificatives: [],
    expSignificatives_en: [],
    grade: null,
    metier: null,
  })

  // ??? used to change 'formData' state
  const handleChangeFormData = (key, value) => {
    setFormData({ ...formData, [key]: value })
  }

  const [addProfileIsLoading, setAddProfileIsLoading] = useState(false)
  const { doRequest: addProfileRequest, errors: addProfileErrors } = useRequest({
    url: "/profil/add",
    method: "post",
    onSuccess: (data) => {
      dispatch(profileActions.getProfil(data))
    },
    onError: () => {
      setAddProfileIsLoading(false)
    },
  })

  /**
   * @author Dorsaf Elhamedi
   * Vérification des champs obligatoires - FIXED VERSION
   */
  const validateExperiences = () => {
    const invalidFields = [] // Clear invalidFields at the start of each validation

    const expSignificativesKey = profile.cvLanguage === "fr" ? profile.expSignificatives : profile.expSignificatives_en

    // If no experiences exist, validation passes
    if (!expSignificativesKey || expSignificativesKey.length === 0) {
      return { isValid: true, errors: [] }
    }

    const isAllValid = expSignificativesKey.every((exp) => {
      // Check if experience has any meaningful data
      const hasAnyData =
        exp.employeur?.trim() ||
        exp.expposte?.trim() ||
        exp.expperiode?.from ||
        exp.expperiode?.to ||
        (exp.projets && exp.projets.length > 0)

      // Skip validation for completely empty experiences
      if (!hasAnyData) {
        return true
      }

      // Validate required fields for experiences with data
      const isEmployeurValid = exp.employeur?.trim() !== ""
      const isExpFromperiodeValid = exp.expperiode?.from && new Date(exp.expperiode.from) != "Invalid Date"
      const isExpToperiodeValid =
        exp.expperiode?.to && (exp.expperiode.to === "current" || new Date(exp.expperiode.to) != "Invalid Date")
      const isExpposteValid = exp.expposte?.trim() !== ""
      const isProjetsValid = Array.isArray(exp.projets) && exp.projets.length > 0

      if (!isEmployeurValid) {
        invalidFields.push("Le champs Employeur est obligatoire")
      }
      if (!isExpFromperiodeValid) {
        invalidFields.push("La date début de l'expérience est obligatoire")
      }
      if (!isExpToperiodeValid) {
        invalidFields.push("La date fin de l'expérience est obligatoire")
      }
      if (!isExpposteValid) {
        invalidFields.push("Le champs poste est obligatoire")
      }
      if (!isProjetsValid) {
        invalidFields.push("Le projet est obligatoire")
      }

      // Check the projects' attributes only if projects exist
      let areProjetAttributesValid = true
      if (exp.projets && exp.projets.length > 0) {
        areProjetAttributesValid = exp.projets.every((projet) => {
          // Check if project has any meaningful data
          const projectHasData =
            projet.client?.trim() ||
            projet.contexte?.trim() ||
            projet.pjtperiode?.from ||
            projet.pjtperiode?.to ||
            (projet.taches && projet.taches.length > 0)

          // Skip validation for empty projects
          if (!projectHasData) {
            return true
          }

          const isClientValid = projet.client?.trim() !== ""
          const isPjtFromperiodeValid = projet.pjtperiode?.from && new Date(projet.pjtperiode.from) != "Invalid Date"
          const isPjtToperiodeValid =
            projet.pjtperiode?.to &&
            (projet.pjtperiode.to === "current" || new Date(projet.pjtperiode.to) != "Invalid Date")
          const isContexteValid = projet.contexte?.trim() !== ""
          const areTachesValid = Array.isArray(projet.taches) && projet.taches.length > 0
          const areTachesNotEmpty = projet.taches?.every((tache) => tache?.trim() !== "")

          if (!isClientValid) {
            invalidFields.push("Le client du projet est obligatoire")
          }
          if (!isPjtFromperiodeValid) {
            invalidFields.push("La date début du projet est obligatoire")
          }
          if (!isPjtToperiodeValid) {
            invalidFields.push("La date fin du projet est obligatoire")
          }
          if (!isContexteValid) {
            invalidFields.push("Le contexte du projet est obligatoire")
          }
          if (!areTachesValid || !areTachesNotEmpty) {
            invalidFields.push("Les tâches du projet sont obligatoires")
          }

          return (
            isClientValid &&
            isPjtToperiodeValid &&
            isPjtFromperiodeValid &&
            isContexteValid &&
            areTachesValid &&
            areTachesNotEmpty
          )
        })
      }

      return (
        isEmployeurValid &&
        isExpFromperiodeValid &&
        isExpToperiodeValid &&
        isExpposteValid &&
        isProjetsValid &&
        areProjetAttributesValid
      )
    })

    return { isValid: isAllValid, errors: invalidFields }
  }

  // Get validation results
  const validationResult = validateExperiences()
  const isAllValid = validationResult.isValid
  const invalidFields = validationResult.errors

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Final validation before submission
    const finalValidation = validateExperiences()
    if (!finalValidation.isValid) {
      return
    }

    const newData = new FormData()

    newData.append("user", userStore.user._id)
    // Corrected: Use profile.poste directly as it's already the ID string
    newData.append("poste_id", profile.poste || null)
    newData.append("experienceYears", profile.experienceYears === "" ? null : profile.experienceYears)
    newData.append("description", profile.description === "undefined" ? "" : profile.description || "")
    newData.append("langues", JSON.stringify(profile.langues))
    newData.append("formations", JSON.stringify(profile.formations))
    newData.append("formations_en", JSON.stringify(profile.formations_en))
    newData.append("cvLanguage", profile.cvLanguage)
    /* change data format of expMetiers , expLogicielles , expTechniques , competences , expSignificatives*/
    newData.append("expMetiers", JSON.stringify(profile.expMetiers))
    newData.append("expLogicielles", JSON.stringify(profile.expLogicielles))
    newData.append("expTechniques", JSON.stringify(profile.expTechniques))
    newData.append("competences", JSON.stringify(profile.competences))

    // Corrected: Use profile.grade?.id and profile.metier?.id
    newData.append("grade_id", profile.grade?.id || null)
    newData.append("metier_id", profile.metier?.id || null)

    newData.append("expSignificatives", JSON.stringify(profile.expSignificatives))
    newData.append("expSignificatives_en", JSON.stringify(profile.expSignificatives_en))

    setAddProfileIsLoading(true)

    if (formData.image) {
      const present_key = "ofsk47h8"
      const cloudinary_name = "dcyj0xez9"
      const cloudinaryData = new FormData()
      cloudinaryData.append("file", formData.image)
      cloudinaryData.append("upload_preset", present_key)
      cloudinaryData.append("folder", "teamwill/profils")

      try {
        const cloudinaryResponse = await axios.post(
          `https://api.cloudinary.com/v1_1/${cloudinary_name}/image/upload/`,
          cloudinaryData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        )

        const cloudinaryData_result = cloudinaryResponse.data
        const cloudinaryUrl = cloudinaryData_result.secure_url
        newData.append("images", cloudinaryUrl)
      } catch (error) {
        console.error("Cloudinary upload error:", error)
        setAddProfileIsLoading(false)
        return
      }
    }

    // Submit the profile
    await addProfileRequest(newData)
  }

  return (
    <>
      <div className="min-h-full w-full flex items-center md:py-10 py-5 justify-center">
        <div className="md:py-7 py-3 md:px-10 px-5 flex flex-col items-center justify-center md:rounded-md bg-white w-full shadow-lg shadow-neutral-300 md:w-11/12 lg:w-9/12 xl:w-8/12 min-h-[90dvh] 2xl:min-h-[70dvh] xl:min-h-[85dvh] lg:min-h-[80dvh] max-w-[1000px]">
          <StepsProgressionBar steps={steps} currentStepIndex={currentStep} />
          <CreateProfileContext.Provider value={{ formData, handleChangeFormData, setFormData }}>
            <div className="flex flex-col justify-center items-center xl:w-9/12 sm:w-10/12 w-full flex-1 py-5 mb-3">
              <Outlet />
            </div>
          </CreateProfileContext.Provider>
          {addProfileErrors}

          {/* Show validation errors only on the experience step and only if there are actual errors */}
          {currentStep === steps.length && invalidFields.length > 0 && (
            <div className="w-full mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm font-medium mb-2">
                * Champs obligatoires - Veuillez remplir tous les champs.
              </p>
              <ul className="text-red-600 text-xs space-y-1">
                {invalidFields.map((error, index) => (
                  <li key={index}>• {error}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex md:flex-row flex-col-reverse items-center md:space-x-8 md:w-fit sm:w-10/12 w-full md:ml-auto mt-auto">
            {currentStep !== 1 && (
              <button
                disabled={addProfileIsLoading}
                onClick={moveToPreviousStep}
                className="flex items-center space-x-3 md:mt-0 mt-3"
              >
                <p className="text-neutral-500 text-sm font-semibold hover:underline">{TextData.profile.btnBack}</p>
              </button>
            )}

            {currentStep !== steps?.length && (
              <button
                onClick={moveToNextStep}
                className="lg:duration-300 rounded-md md:px-6 md:w-fit w-full py-2 lg:delay-75 lg:hover:shadow-lg lg:hover:shadow-greenTW/80 bg-greenTW lg:hover:-translate-y-2 lg:hover:scale-105 lg:will-change-contents cursor-pointer"
              >
                <p className="text-white text-sm font-semibold">{TextData.profile.btnSuivant}</p>
              </button>
            )}

            {currentStep === steps?.length && isAllValid && (
              <button
                disabled={addProfileIsLoading}
                onClick={handleSubmit}
                className="lg:duration-300 rounded-md flex items-center justify-center md:px-6 md:w-fit w-full py-2 lg:delay-75 lg:enabled:hover:shadow-lg lg:enabled:hover:shadow-greenTW/80 bg-greenTW lg:enabled:hover:-translate-y-2 lg:enabled:hover:scale-105 lg:enabled:will-change-contents cursor-pointer"
              >
                {!addProfileIsLoading ? (
                  <p className="text-white text-sm font-semibold">{TextData.profile.btnSave}</p>
                ) : (
                  <Loader border="3px" size="20px" color="white" />
                )}
              </button>
            )}

            {currentStep === steps?.length && !isAllValid && (
              <button
                disabled
                className="lg:duration-300 rounded-md flex items-center justify-center md:px-6 md:w-fit w-full py-2 bg-slate-500 cursor-not-allowed"
              >
                <p className="text-white text-sm font-semibold">{TextData.profile.btnSave}</p>
              </button>
            )}
          </div>
        </div>
      </div>
      <FooterBase />
    </>
  )
}

export default CreateProfileLayout
