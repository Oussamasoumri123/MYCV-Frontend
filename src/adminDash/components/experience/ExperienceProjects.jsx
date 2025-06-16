/** 
 * @author Raed Bouafif
 * Project section component -- under ProfilePopup vue and under EpertiseSignificative component
 */
import React, { useState  } from 'react'

const ExperienceProjects = ({ projects , experienceIndex , visibileExperienceProjectsIndex , setVisibileExperienceProjectsIndex }) => {
    const [selectedProject, setSelectedProject] = useState(null)
    const showProject = (data)=>{
        if(visibileExperienceProjectsIndex === experienceIndex && data?.index === selectedProject?.index){
            setVisibileExperienceProjectsIndex(null)
            setSelectedProject(null)
        }else{
            setVisibileExperienceProjectsIndex(experienceIndex)
            setSelectedProject(data)
        }
    }

    const convertDateFormat = (originalDate) => {
        const date = new Date(originalDate);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Note: Months are zero-based
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    }

    return (
        <div className='flex flex-col flex-1'>
            <div className="flex items-center justify-center space-x-5 flex-wrap">
            {(projects?.length > 0) && projects.map((project, index) => {
                return (
                    <span key={index} onClick={() => showProject({ project, index })} className={`${(selectedProject?.index === index && visibileExperienceProjectsIndex === experienceIndex) ? "bg-greenTW text-white" : "text-greenTW"} border-2 border-greenTW px-1 py-0.5 rounded-md text-xs font-semibold cursor-pointer hover:bg-greenTW hover:text-white duration-200 delay-75`}>
                        Projet-{index + 1}
                    </span>
                )
            })}
        </div>
        {((visibileExperienceProjectsIndex === experienceIndex) && (selectedProject)) && 
            <div className='self-start w-full flex flex-col p-1'>
                <p className='text-xs text-left'><span className='text-sm font-semibold'>Contexte: </span>{selectedProject?.project?.contexte}</p>
                <p className='text-xs text-left'><span className='text-sm font-semibold'>Client: </span>{selectedProject?.project?.client}</p>
                <p className='text-xs text-left'><span className='text-sm font-semibold'>Période: </span> {convertDateFormat(selectedProject?.project?.pjtperiode?.from)}--{convertDateFormat(selectedProject?.project?.pjtperiode?.to)}</p>
                <p className='text-xs text-left'>
                    <span className='text-sm font-semibold'>
                        Tâches: {selectedProject?.project?.taches?.map( (element,index) => {
                            if( selectedProject?.project?.taches?.length === index+1){
                                return(
                                    <span className='text-xs font-normal' key={index}>{element}</span>
                                )
                            }else{
                                return(
                                    <span className='text-xs font-normal' key={index}>{element} - </span>
                                )
                            }
                        })}
                </span>
                </p>
            </div>
        }
        </div>
        
    )
}

export default ExperienceProjects