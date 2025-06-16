import React, { useLayoutEffect, useRef } from 'react'
import CVPage from './CVPage';
import { createRoot } from 'react-dom/client';

const CvRightSide = ({ screenDPI, profile, user, cvLanguage }) => {
    function pixelsToMillimeters(pixelHeight) {
        const millimeterHeight = pixelHeight / screenDPI * 25.4;
        return millimeterHeight;
    }
    const a4Heigh = 185
    const isMounted = useRef(false)

    useLayoutEffect(() => {
        const processCv = async () => {
            const pdfContainer = document.getElementById("pdfPreviewContainer")
            var container = document.getElementById("previewRightSide")
            if (!isMounted.current && screenDPI && profile._id && user._id && pdfContainer && container) {
                var leafElements = []
                isMounted.current = true
                const findLeafElements = (node) => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        if (node.children.length === 0 || node.tagName === "P") {
                            leafElements.push(node);
                        } else {
                            Array.from(node.children).forEach(child => {
                                findLeafElements(child);
                            });
                        }
                    }
                };
                if (container.children.length) findLeafElements(container)
                // todo: move the function to utils
                const getPositionWithinParent = (element, parent) => {
                    const parentPosition = parent.getBoundingClientRect()
                    const elementPosition = element.getBoundingClientRect()
                    return {
                        top: elementPosition.top - parentPosition.top,
                        left: elementPosition.left - parentPosition.left,
                    }
                }
                const result = [...leafElements]
                var counter = 0
                var newContainer
                var childsToAppend = []

                while (result.length) {
                    var table = [...result]
                    // eslint-disable-next-line no-loop-func
                    const processReplace = async () => {
                        return new Promise((resolve, reject) => {
                            const observer = new MutationObserver((mutationsList, observer) => {
                                for (const mutation of mutationsList) {
                                    if (mutation.type === 'childList') {
                                        const newChild = document.querySelector(`#preview_page_${counter - 1} .preview_content`);
                                        if (newChild) {
                                            newContainer = newChild
                                            // eslint-disable-next-line no-loop-func
                                            childsToAppend.forEach((child) => {
                                                document.querySelector(`#preview_page_${counter - 1} .preview_content`)?.appendChild(child)

                                            })
                                            observer.disconnect();
                                            resolve()
                                        }
                                    }
                                }
                            });
                            observer.observe(pdfContainer, { childList: true, subtree: true });
                        })
                    }
                    if (childsToAppend.length) await processReplace()

                    childsToAppend = []
                    // eslint-disable-next-line no-loop-func
                    for (var index in table) {
                        var element = table[index]
                        const topPosition = pixelsToMillimeters(getPositionWithinParent(element, newContainer || container).top)
                        const elementHeight = pixelsToMillimeters(element.clientHeight)
                        let elementPage = Math.floor((topPosition + elementHeight) / (a4Heigh - 6))

                        if (elementPage > 0) {
                            element.parentNode.removeChild(element)
                            childsToAppend.push(element)
                        } else {
                            result.splice(index, 1)
                        }
                    }
                    if (childsToAppend.length) {
                        const newDiv = document.createElement('div');
                        const root = createRoot(newDiv);
                        root.render(<CVPage index={counter} screenDPI={screenDPI} user={user} profile={profile} />);
                        pdfContainer.appendChild(newDiv);

                        counter++
                    }
                }
            }
        }
        processCv()
    }, [screenDPI, profile._id, user._id])
    if (!profile._id || !user._id) return <></>
  return (
    cvLanguage === 'fr' ? (
      <div id="previewRightSide" className='bg-[#F2F2F2] flex flex-col w-[70%] h-[185mm] ml-auto px-7 p-3'>
            {(profile.competences && profile.competences.length !== 0) && <div className='flex flex-col w-full'>
                <h2 className='text-lg text-[#046167] font-montserrat-bold mb-2 text-left'>Principales compétences</h2>
                <div className='grid grid-cols-2 gap-1 w-full'>
                    {profile.competences.map((skill, index) => {
                        return <div key={index} className="flex items-start space-x-4 text-xs">
                            <p className='border-[2px] relative top-1 w-[6px] h-[6px] border-[#046167]'></p>
                            <p className='font-montserrat-medium'>{skill.competenceName}</p>
                        </div>
                    })}
                </div>
            </div>}
            {(profile.expSignificatives && profile.expSignificatives?.length !== 0) && <div className='flex mt-3 flex-col w-full text-left'>
                <h2 className='text-lg w-full text-[#046167] font-montserrat-bold'>Expériences significatives</h2>
                <div className='flex flex-col'>
                    {profile.expSignificatives.map((experience, index) => {
                        var experienceStartDate = experience.expperiode.from.toUTCString().split(" ")
                        experienceStartDate = `${experienceStartDate[1]} ${experienceStartDate[2]} ${experienceStartDate[3]}`
                        var experienceEndDate
                        if (experience.expperiode.to instanceof Date) {
                            experienceEndDate = experience.expperiode.to.toUTCString().split(" ")
                            experienceEndDate = `${experienceEndDate[1]} ${experienceEndDate[2]} ${experienceEndDate[3]}`
                        } else {
                            experienceEndDate = "Présent"
                        }
                        return <div key={index}>
                            <p className='font-montserrat-semibold w-full text-left text-sm text-black'>{experience.employeur} - de {experienceStartDate} {experienceEndDate === "Présent" ? "jusqu'à" : "à"} {experienceEndDate} - {experience.expposte}</p>
                            <div className="flex flex-col">
                                {experience.projets?.map((project, index) => {
                                    var projectStartDate = project.pjtperiode.from.toUTCString().split(" ")
                                    projectStartDate = `${projectStartDate[1]} ${projectStartDate[2]} ${projectStartDate[3]}`
                                    var projectEndDate
                                    if (project.pjtperiode.to instanceof Date) {
                                        projectEndDate = project.pjtperiode.to.toUTCString().split(" ")
                                        projectEndDate = `${projectEndDate[1]} ${projectEndDate[2]} ${projectEndDate[3]}`
                                    } else {
                                        projectEndDate = "Présent"
                                    }
                                    return <div key={index}>
                                        <p className='text-[#046166] w-full text-[12px] text-left font-montserrat-semibold'>{project.client} - de {projectStartDate} {projectEndDate === "Présent" ? "jusqu'à" : "à"} {projectEndDate} - {project.contexte} </p>
                                        <div className='flex flex-col'>
                                            {project.taches?.map((line, lineIndex) => {
                                                return <span key={lineIndex} className='w-full text-left font-montserrat-medium text-[11px]'>- {line}</span>
                                            })}
                                        </div>
                                    </div>
                                })}
                            </div>
                        </div>
                    })}
                </div>
            </div>}
        </div>
    ) : (
      <div id="previewRightSide" className='bg-[#F2F2F2] flex flex-col w-[70%] h-[185mm] ml-auto px-7 p-3'>
        {(profile.competences && profile.competences.length !== 0) && <div className='flex flex-col w-full'>
          <h2 className='text-lg text-[#046167] font-montserrat-bold mb-2 text-left'>Principales compétences</h2>
          <div className='grid grid-cols-2 gap-1 w-full'>
            {profile.competences.map((skill, index) => {
              return <div key={index} className="flex items-start space-x-4 text-xs">
                <p className='border-[2px] relative top-1 w-[6px] h-[6px] border-[#046167]'></p>
                <p className='font-montserrat-medium'>{skill.competenceName_en}</p>
              </div>
            })}
          </div>
        </div>}
        {(profile.expSignificatives_en && profile.expSignificatives_en?.length !== 0) && <div className='flex mt-3 flex-col w-full text-left'>
          <h2 className='text-lg w-full text-[#046167] font-montserrat-bold'>Expériences significatives</h2>
          <div className='flex flex-col'>
            {profile.expSignificatives_en.map((experience, index) => {
              var experienceStartDate = experience.expperiode.from.toUTCString().split(" ")
              experienceStartDate = `${experienceStartDate[1]} ${experienceStartDate[2]} ${experienceStartDate[3]}`
              var experienceEndDate
              if (experience.expperiode.to instanceof Date) {
                experienceEndDate = experience.expperiode.to.toUTCString().split(" ")
                experienceEndDate = `${experienceEndDate[1]} ${experienceEndDate[2]} ${experienceEndDate[3]}`
              } else {
                experienceEndDate = "Présent"
              }
              return <div key={index}>
                <p className='font-montserrat-semibold w-full text-left text-sm text-black'>{experience.employeur} - de {experienceStartDate} {experienceEndDate === "Présent" ? "jusqu'à" : "à"} {experienceEndDate} - {experience.expposte}</p>
                <div className="flex flex-col">
                  {experience.projets?.map((project, index) => {
                    var projectStartDate = project.pjtperiode.from.toUTCString().split(" ")
                    projectStartDate = `${projectStartDate[1]} ${projectStartDate[2]} ${projectStartDate[3]}`
                    var projectEndDate
                    if (project.pjtperiode.to instanceof Date) {
                      projectEndDate = project.pjtperiode.to.toUTCString().split(" ")
                      projectEndDate = `${projectEndDate[1]} ${projectEndDate[2]} ${projectEndDate[3]}`
                    } else {
                      projectEndDate = "Présent"
                    }
                    return <div key={index}>
                      <p className='text-[#046166] w-full text-[12px] text-left font-montserrat-semibold'>{project.client} - de {projectStartDate} {projectEndDate === "Présent" ? "jusqu'à" : "à"} {projectEndDate} - {project.contexte} </p>
                      <div className='flex flex-col'>
                        {project.taches?.map((line, lineIndex) => {
                          return <span key={lineIndex} className='w-full text-left font-montserrat-medium text-[11px]'>- {line}</span>
                        })}
                      </div>
                    </div>
                  })}
                </div>
              </div>
            })}
          </div>
        </div>}
      </div>
    ))
}

export default CvRightSide