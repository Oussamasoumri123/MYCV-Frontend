"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { profileActions } from "../Redux/profileReducer"
import TextData from "../static/fr.json"
import ExperienceAccordion from "../components/ExperienceAccordion"

const CreateExperiencePage = () => {
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.profil)

  const isEnglish = profile.cvLanguage === "en"
  const experiences = isEnglish ? profile.expSignificatives_en : profile.expSignificatives

  useEffect(() => {
    // Initialize with one empty experience if none exist
    if (!experiences || experiences.length === 0) {
      // Dispatch addExpSig to add the initial empty experience
      dispatch(profileActions.addExpSig())
    }
  }, [dispatch, experiences])

  // Add new experience
  const handleAddExperience = (e) => {
    e.preventDefault()
    dispatch(profileActions.addExpSig())
  }

  // Remove experience
  const handleRemoveExperience = (e, expIndex) => {
    e.preventDefault()
    dispatch(profileActions.deleteExpSig({ index: expIndex }))
  }

  // Update experience field
  const handleExperienceChange = (expIndex, field, value) => {
    if (field.includes("expperiode.")) {
      const name = field.split(".")[1]
      dispatch(profileActions.updateDateExpSignificative({ index: expIndex, name, value }))
    } else {
      dispatch(profileActions.updateExpSignificative({ index: expIndex, name: field, value }))
    }
  }

  // Add new project to experience
  const handleAddProject = (expIndex) => {
    dispatch(profileActions.addProjet({ index: expIndex }))
  }

  // Remove project from experience
  const handleRemoveProject = (expIndex, projIndex) => {
    dispatch(profileActions.deleteProjet({ exp: expIndex, index: projIndex }))
  }

  // Update project field
  const handleProjectChange = (expIndex, projIndex, field, value) => {
    if (field.includes("pjtperiode.")) {
      const name = field.split(".")[1]
      dispatch(profileActions.updateDateProjet({ exp: expIndex, index: projIndex, name, value }))
    } else {
      dispatch(profileActions.updateProjet({ exp: expIndex, index: projIndex, name: field, value }))
    }
  }

  // Add new task to project
  const handleAddTask = (expIndex, projIndex) => {
    dispatch(profileActions.addTache({ exp: expIndex, prj: projIndex }))
  }

  // Remove task from project
  const handleRemoveTask = (expIndex, projIndex, taskIndex) => {
    dispatch(profileActions.deleteTache({ exp: expIndex, prj: projIndex, index: taskIndex }))
  }

  // Update task
  const handleTaskChange = (expIndex, projIndex, taskIndex, value) => {
    dispatch(profileActions.updateTache({ exp: expIndex, prj: projIndex, index: taskIndex, value }))
  }

  return (
    <div className="w-full space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{TextData.profile.steps.experiences}</h2>
        <p className="text-gray-600 text-sm">Ajoutez vos expériences professionnelles significatives</p>
      </div>

      {/* Experiences List using ExperienceAccordion */}
      <div className="space-y-4">
        {experiences.map((experience, expIndex) => (
          <ExperienceAccordion
            key={expIndex}
            index={expIndex}
            expSignificativesLength={experiences.length}
            addExpSig={handleAddExperience} // Pass the local handler
            deleteExpSig={(e) => handleRemoveExperience(e, expIndex)} // Pass the local handler
          >
            {/* Experience Fields - This is the children content */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Employeur <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={experience.employeur || ""}
                    onChange={(e) => handleExperienceChange(expIndex, "employeur", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent"
                    placeholder="Nom de l'entreprise"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Poste <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={experience.expposte || ""}
                    onChange={(e) => handleExperienceChange(expIndex, "expposte", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent"
                    placeholder="Intitulé du poste"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de début <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="date"
                    // Convert Date object to YYYY-MM-DD string for input type="date"
                    value={
                      experience.expperiode?.from instanceof Date && !isNaN(experience.expperiode.from)
                        ? experience.expperiode.from.toISOString().split("T")[0]
                        : ""
                    }
                    onChange={(e) => handleExperienceChange(expIndex, "expperiode.from", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date de fin <span className="text-red-500">*</span>
                  </label>
                  <div className="space-y-2">
                    <input
                      type="date"
                      // Convert Date object to YYYY-MM-DD string, handle "current"
                      value={
                        experience.expperiode?.to === "current"
                          ? ""
                          : experience.expperiode?.to instanceof Date && !isNaN(experience.expperiode.to)
                            ? experience.expperiode.to.toISOString().split("T")[0]
                            : ""
                      }
                      onChange={(e) => handleExperienceChange(expIndex, "expperiode.to", e.target.value)}
                      disabled={experience.expperiode?.to === "current"}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent disabled:bg-gray-100"
                    />
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={experience.expperiode?.to === "current"}
                        onChange={(e) =>
                          handleExperienceChange(expIndex, "expperiode.to", e.target.checked ? "current" : "")
                        }
                        className="mr-2 text-[#93A84C] focus:ring-[#93A84C]"
                      />
                      <span className="text-sm text-gray-600">Poste actuel</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Projects Section */}
              <div className="border-t pt-4 mt-6">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="text-md font-semibold text-gray-700">
                    Projets <span className="text-red-500">*</span>
                  </h4>
                  <button
                    onClick={() => handleAddProject(expIndex)}
                    className="flex items-center space-x-2 text-[#93A84C] hover:text-[#7a8a3c] text-sm font-medium"
                    type="button"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M7.19922 10.0612V6.31116H10.9375V3.81116H7.19922V0.0611572H4.70703V3.81116H0.96875V6.31116H4.70703V10.0612H7.19922Z"
                        fill="currentColor"
                      />
                    </svg>
                    <span>Ajouter un projet</span>
                  </button>
                </div>

                {experience.projets?.map((project, projIndex) => (
                  <div key={projIndex} className="bg-[#EFF1E9]/30 rounded-md p-4 mb-4 border border-[#CED6B1]">
                    <div className="flex justify-between items-center mb-3">
                      <h5 className="text-sm font-medium text-gray-600">Projet {projIndex + 1}</h5>
                      {experience.projets.length > 1 && (
                        <button
                          onClick={() => handleRemoveProject(expIndex, projIndex)}
                          className="text-red-500 hover:text-red-700 p-1"
                          type="button"
                        >
                          <svg className="w-4 h-4" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M0.969401 13.8333C0.969401 14.75 1.71706 15.5 2.63086 15.5H9.27669C10.1905 15.5 10.9382 14.75 10.9382 13.8333V3.83333H0.969401V13.8333ZM11.7689 1.33333H8.86133L8.0306 0.5H3.87695L3.04622 1.33333H0.138672V3H11.7689V1.33333Z"
                              fill="currentColor"
                            />
                          </svg>
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Client <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={project.client || ""}
                          onChange={(e) => handleProjectChange(expIndex, projIndex, "client", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent text-sm"
                          placeholder="Nom du client"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Contexte <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={project.contexte || ""}
                          onChange={(e) => handleProjectChange(expIndex, projIndex, "contexte", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent text-sm"
                          placeholder="Contexte du projet"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Date de début <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          // Convert Date object to YYYY-MM-DD string for input type="date"
                          value={
                            project.pjtperiode?.from instanceof Date && !isNaN(project.pjtperiode.from)
                              ? project.pjtperiode.from.toISOString().split("T")[0]
                              : ""
                          }
                          onChange={(e) => handleProjectChange(expIndex, projIndex, "pjtperiode.from", e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent text-sm"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Date de fin <span className="text-red-500">*</span>
                        </label>
                        <div className="space-y-2">
                          <input
                            type="date"
                            // Convert Date object to YYYY-MM-DD string, handle "current"
                            value={
                              project.pjtperiode?.to === "current"
                                ? ""
                                : project.pjtperiode?.to instanceof Date && !isNaN(project.pjtperiode.to)
                                  ? project.pjtperiode.to.toISOString().split("T")[0]
                                  : ""
                            }
                            onChange={(e) => handleProjectChange(expIndex, projIndex, "pjtperiode.to", e.target.value)}
                            disabled={project.pjtperiode?.to === "current"}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent text-sm disabled:bg-gray-100"
                          />
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              checked={project.pjtperiode?.to === "current"}
                              onChange={(e) =>
                                handleProjectChange(
                                  expIndex,
                                  projIndex,
                                  "pjtperiode.to",
                                  e.target.checked ? "current" : "",
                                )
                              }
                              className="mr-2 text-[#93A84C] focus:ring-[#93A84C]"
                            />
                            <span className="text-xs text-gray-600">Projet en cours</span>
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Tasks Section */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <label className="block text-sm font-medium text-gray-700">
                          Tâches <span className="text-red-500">*</span>
                        </label>
                        <button
                          onClick={() => handleAddTask(expIndex, projIndex)}
                          className="text-[#93A84C] hover:text-[#7a8a3c] text-xs font-medium"
                          type="button"
                        >
                          + Ajouter une tâche
                        </button>
                      </div>

                      <div className="space-y-2">
                        {project.taches?.map((task, taskIndex) => (
                          <div key={taskIndex} className="flex items-center space-x-2">
                            <input
                              type="text"
                              value={task || ""}
                              onChange={(e) => handleTaskChange(expIndex, projIndex, taskIndex, e.target.value)}
                              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#93A84C] focus:border-transparent text-sm"
                              placeholder="Description de la tâche"
                            />
                            {project.taches.length > 1 && (
                              <button
                                onClick={() => handleRemoveTask(expIndex, projIndex, taskIndex)}
                                className="text-red-500 hover:text-red-700 p-1"
                                type="button"
                              >
                                <svg
                                  className="w-4 h-4"
                                  viewBox="0 0 12 16"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M0.969401 13.8333C0.969401 14.75 1.71706 15.5 2.63086 15.5H9.27669C10.1905 15.5 10.9382 14.75 10.9382 13.8333V3.83333H0.969401V13.8333ZM11.7689 1.33333H8.86133L8.0306 0.5H3.87695L3.04622 1.33333H0.138672V3H11.7689V1.33333Z"
                                    fill="currentColor"
                                  />
                                </svg>
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ExperienceAccordion>
        ))}
      </div>
    </div>
  )
}

export default CreateExperiencePage
