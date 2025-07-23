"use client"

import React from "react"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { useState } from "react"
import ExpertiseMetier from "../expertiseMetierSearch"
import ExpertiseLogicielle from "../expertiseLogicilleSearch"
import ExpertiseTechnique from "../expertiseTechniqueSearch"
import Joyride, { ACTIONS, EVENTS, STATUS } from "react-joyride"
import { ReactComponent as AskBgIcon } from "./../../assets/SVGs/helpBg.svg"
import data from "../../static/fr.json"
import axios from "axios" // Import axios for fetching all expertises

/**
 * @author Oussama EL BENNEY
 */
const ExpertiseStep = () => {
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.profil)
  //eslint-disable-next-line
  const [joyrideRun, setJoyrideRun] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)

  // New states to hold all available expertises
  const [allAvailableExpertisesMetiers, setAllAvailableExpertisesMetiers] = useState([])
  const [allAvailableExpertisesLogicielles, setAllAvailableExpertisesLogicielles] = useState([])
  const [allAvailableExpertisesTechniques, setAllAvailableExpertisesTechniques] = useState([])

  // Removed the useRequest for fetchPosteByPosteID as expertise is now independent of poste

  // Fetch all available Metier Expertises
  useEffect(() => {
    const fetchAllExpertisesMetiers = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/expertiseMetier/getAllExpertiseMetiers")
        if (response.data && response.data.expertiseMetiers) {
          setAllAvailableExpertisesMetiers(response.data.expertiseMetiers)
        }
      } catch (error) {
        console.error("ExpertiseCreateStep: Error fetching all metier expertises:", error)
      }
    }
    fetchAllExpertisesMetiers()
  }, []) // Empty dependency array means this runs once on mount

  // Fetch all available Logicielle Expertises
  useEffect(() => {
    const fetchAllExpertisesLogicielles = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/expertiseLogicielle/getAllExpertiseLogicielles")
        if (response.data && response.data.expertiseLogicielles) {
          setAllAvailableExpertisesLogicielles(response.data.expertiseLogicielles)
        }
      } catch (error) {
        console.error("ExpertiseCreateStep: Error fetching all logicielle expertises:", error)
      }
    }
    fetchAllExpertisesLogicielles()
  }, []) // Empty dependency array means this runs once on mount

  // Fetch all available Technique Expertises
  useEffect(() => {
    const fetchAllExpertisesTechniques = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/expertiseTechnique/getAllExpertiseTechniques")
        if (response.data && response.data.expertiseTechniques) {
          setAllAvailableExpertisesTechniques(response.data.expertiseTechniques)
        }
      } catch (error) {
        console.error("ExpertiseCreateStep: Error fetching all technique expertises:", error)
      }
    }
    fetchAllExpertisesTechniques()
  }, []) // Empty dependency array means this runs once on mount

  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for ExpertiseStep
   */
  const joyrideSteps = [
    {
      target: ".joyride-expertise",
      content:
        "Etape 4: Veuillez selectionner au maximum quatre expertises métiers, logicielles et techniques parmi les options de la liste déroulante.",
      disableBeacon: true,
      placement: "right",
    },
  ]
  useEffect(() => {
    const joyrideShownExp = localStorage.getItem("joyrideShownExp")

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownExp) {
      setJoyrideRun(true)

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem("joyrideShownExp", "true")
    }
  }, [])

  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem("joyrideShownExp", "false")

    // Set joyrideRun state to true to trigger joyride on the next render
    setStepIndex(0)
    setJoyrideRun(true)
  }
  const handleJoyrideCallback = (data) => {
    const { action, type, status, index } = data
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {
      // Update state to advance the tour

      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1))
    } else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {
      // Need to set our running state to false, so we can restart if we click start again.

      setJoyrideRun(false)
      setStepIndex(0)
    }
  }

  return (
    <React.Fragment>
      <Joyride
        key={`joyride_${joyrideRun}`}
        steps={joyrideSteps}
        run={joyrideRun}
        continuous
        locale={{ back: "Précédent", close: "Fermer", last: "Terminer", next: "Suivant", skip: "Passer" }}
        hideCloseButton
        showSkipButton
        spotlightClicks
        disableOverlayClose
        disableCloseOnEsc
        styles={{
          options: {
            primaryColor: "#93a84c", // Set the primary color here
          },
        }}
        stepIndex={stepIndex}
        callback={handleJoyrideCallback}
      />

      <div className="joyride-expertise relative w-10/12">
        <div className="flex items-center justify-center my-2 w-full gap-4">
          <div className="">
            <h3 className="font-bold md:text-lg text-lg">{data.profile.sections.expMetiers.addExpertise}</h3>
          </div>
          {/* Fixed: Removed outer button to prevent nesting warning */}
          <AskBgIcon onClick={resetJoyride} className="w-8 h-8 cursor-pointer" />
        </div>
        {/**
         * @author Dorsaf Elhamedi
         * Appel des composants CompetenceSearch, ExpertiseMetier, ExpertiseLogicielle et ExpertiseTechnique en envoyant la liste correspondante à chacun comme props.
         */}
        {/*Expertise Metiers */}
        <ExpertiseMetier expertiseMetier={allAvailableExpertisesMetiers} type="create" />
        {/*Expertise Logicielles */}
        <ExpertiseLogicielle expertiseLogicielle={allAvailableExpertisesLogicielles} type="create" />
        {/*Expertise Techniques */}
        <ExpertiseTechnique expertiseTechnique={allAvailableExpertisesTechniques} type="create" />
      </div>
    </React.Fragment>
  )
}

export default ExpertiseStep
