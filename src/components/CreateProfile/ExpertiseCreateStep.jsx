import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { useState } from "react";
import { getPostesByPosteName } from "../../Redux/posteByNameReducer";
import ExpertiseMetier from "../expertiseMetierSearch";
import ExpertiseLogicielle from "../expertiseLogicilleSearch";
import ExpertiseTechnique from "../expertiseTechniqueSearch";
import Joyride, { ACTIONS, EVENTS, STATUS } from 'react-joyride';
import { ReactComponent as AskBgIcon } from "./../../assets/SVGs/helpBg.svg";
import data from "../../static/fr.json";
import { useRequest } from "../../hooks/useRequest";

/**
 * @author Oussama EL BENNEY
 */
const ExpertiseStep = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  //eslint-disable-next-line
  const [joyrideRun, setJoyrideRun] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);



  const [expertisesLogicielles, setExpertisesLogicielle] = useState([]);
  const [expertisesTechniques, setExpertisesTechniques] = useState([]);
  const [expertisesMetiers, setExpertisesMetiers] = useState([]);

  const { doRequest: fetchPosteByPosteID, errors } = useRequest({
    url: `http://localhost:443/api/poste/getPoste/${profile.poste}`,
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
  /**
   * @Author Anas Zaghouani
   * @Description Joyride interactive user guide for ExpertiseStep
   */
  const joyrideSteps = [
    {
      target: '.joyride-expertise',
      content: 'Etape 4: Veuillez selectionner au maximum quatre expertises métiers, logicielles et techniques parmi les options de la liste déroulante.',
      disableBeacon: true,
      placement: 'right'

    },



  ]
  useEffect(() => {
    const joyrideShownExp = localStorage.getItem('joyrideShownExp');

    // If joyride has not been shown, set the state to run joyride
    if (!joyrideShownExp) {
      setJoyrideRun(true);

      // Set joyrideShown to true to indicate that joyride has been shown
      localStorage.setItem('joyrideShownExp', 'true');
    }
  }, []);


  const resetJoyride = () => {
    // Reset joyrideShown to false when the button is clicked
    localStorage.setItem('joyrideShownExp', 'false');

    // Set joyrideRun state to true to trigger joyride on the next render
    setStepIndex(0);
    setJoyrideRun(true);
  };
  const handleJoyrideCallback = (data) => {
    const { action, type, status, index } = data;
    if ([EVENTS.STEP_AFTER, EVENTS.TARGET_NOT_FOUND].includes(type)) {

      // Update state to advance the tour

      setStepIndex(index + (action === ACTIONS.PREV ? -1 : 1));

    }

    else if ([STATUS.FINISHED, STATUS.SKIPPED].includes(status)) {

      // Need to set our running state to false, so we can restart if we click start again.

      setJoyrideRun(false);
      setStepIndex(0);

    }

  };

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
            primaryColor: '#93a84c', // Set the primary color here
          },
        }}
        stepIndex={stepIndex}
        callback={handleJoyrideCallback}

      />

      <div className="joyride-expertise relative w-10/12">
        <div className="flex items-center justify-center my-2 w-full gap-4">
          <div className="">
            <h3 className="font-bold md:text-lg text-lg">
              {data.profile.sections.expMetiers.addExpertise}
            </h3>
          </div>
          <button type="button" className=""><AskBgIcon onClick={resetJoyride}
            className="w-8 h-8" />
          </button>
        </div>
        {/**
              * @author Dorsaf Elhamedi
              * Appel des composants CompetenceSearch, ExpertiseMetier, ExpertiseLogicielle et ExpertiseTechnique en envoyant la liste correspondante à chacun comme props.
            */}
        {/*Expertise Metiers */}
        <ExpertiseMetier expertiseMetier={expertisesMetiers} type="create" />
        {/*Expertise Logicielles */}
        <ExpertiseLogicielle expertiseLogicielle={expertisesLogicielles} type="create" />
        {/*Expertise Techniques */}
        <ExpertiseTechnique expertiseTechnique={expertisesTechniques} type="create" />
      </div>
    </React.Fragment>
  );
};

export default ExpertiseStep;
