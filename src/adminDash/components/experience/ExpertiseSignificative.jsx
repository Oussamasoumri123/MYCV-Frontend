/** 
 * @author Raed Bouafif
 * ExperinceSignificative section component -- under ProfilePopup vue
 */

/*IMPORTS*/
import { useState } from 'react'
import ExperienceProjects from './ExperienceProjects'

/*ENDIMPORTS*/

const ExpertiseSignificative = ({expSignificatives}) => {
    const [ visibileExperienceProjectsIndex, setVisibileExperienceProjectsIndex ] = useState(null)


    // convert date to fromat "dd/mm/yyyy"
    const convertDateFormat = (originalDate) => {
        const date = new Date(originalDate);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Note: Months are zero-based
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }

    return(
        <div className="border-lg flex flex-col h-full space-y-3">
            <h3 className="border-solid font-black">Expérience Significatives</h3>
            <div className='flex flex-col h-full overflow-y-auto customScrollBar pr-1 pb-1 space-y-3'>
            { (expSignificatives?.length > 0) && expSignificatives.map( (experience, index) => {
                return(
                    <div
                        key={index}
                        className="expContainer flex flex-col justify-around bg-greenTW/10 shadow-md  border-greenTW rounded-md p-2">
                        <div className="AboutExp">
                            { (experience?.employeur) && <p className='text-xs text-left'><span className='text-sm font-semibold'>Employeur: </span>{experience.employeur}</p>}
                            { (experience?.expperiode) &&<p className='text-xs text-left'><span className='text-sm font-semibold'>Période: </span>{convertDateFormat(experience?.expperiode?.from)}--{convertDateFormat(experience?.expperiode?.to)}</p>}
                            { (experience?.expposte) && <p className='text-xs text-left'><span className='text-sm font-semibold'>Poste: </span>{experience.expposte}</p>}
                        </div>
                        <div className="ProjectExp w-full flex items-start">
                            <span className="text-sm font-semibold text-left">Projects :</span>
                           <ExperienceProjects projects={experience.projets} setVisibileExperienceProjectsIndex={setVisibileExperienceProjectsIndex} experienceIndex={index} visibileExperienceProjectsIndex={visibileExperienceProjectsIndex}/>
                        </div>
                    </div>
                )
            })}
            </div>
        </div>
    )
}

export default ExpertiseSignificative