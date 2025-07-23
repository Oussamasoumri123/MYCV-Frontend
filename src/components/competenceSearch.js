"use client"

import { useContext } from "react"
import { useDispatch, useSelector } from "react-redux"

import { profileActions } from "../Redux/profileReducer"
import TextData from "../static/fr.json"
import Select from "react-select"
import { CreateProfileContext } from "./../pages/CreateProfileLayout"

const Competence = (props) => {
  const competences = props.competences
  const type = props.type

  const isSearchable = true
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.profil)
  const CreateContext = useContext(CreateProfileContext)

  /**
   * @author Dorsaf Elhamedi
   * Créer la liste d'options pour le composant Select à partir de la liste des competences envoyée dans props.
   */
  const competenceOptions = competences
    .map((competence) => {
      if (!competence || !competence._id) {
        return null // Skip invalid objects
      }
      return {
        value: competence._id,
        label:
          profile.cvLanguage === "fr"
            ? competence.competenceName
            : competence.competenceName_en || competence.competenceName, // Fallback to French if English is missing
      }
    })
    .filter(Boolean) // Remove any null entries from invalid objects

  /**
   * @author Dorsaf Elhamedi
   * Ajout de la compétence sélectionnée au profil dans Redux.
   */
  const handleSelectCompetenceChange = (selectedOption) => {
    if (type === "create") {
      CreateContext.handleChangeFormData("competences", [...CreateContext.formData.competences, selectedOption.value])
    }
    dispatch(profileActions.addCompetence(selectedOption.value))
  }

  const deleteCompetence = (e, index) => {
    e.preventDefault()
    if (type === "create") {
      CreateContext.formData.competences.splice(index, 1)
      CreateContext.handleChangeFormData({ ...CreateContext.formData })
    }
    dispatch(profileActions.deleteCompetence({ index }))
  }
  return (
    <div className="bg-white mb-4 w-full md:rounded-[35px]">
      <fieldset>
        <legend className="text-start text-chicago-700 font-semibold mb-2 text-sm">
          {TextData.profile.sections.competences.title}
        </legend>
        {(type === "create" ? CreateContext.formData : profile).competences.length < 4 && (
          <div className="flex flex-row flex-wrap">
            {/*
                @author Dorsaf Elhamedi
                *Utilisation du composant Select-React, intégrant la liste des compétences, avec la possibility de rechercher un nom de compétence.
              */}
            <Select
              className="basic-single w-full border border-neutral-300  rounded-md"
              classNamePrefix="select"
              defaultValue={competenceOptions.length > 0 ? "Select Competence" : null}
              isSearchable={isSearchable}
              name="color"
              onChange={handleSelectCompetenceChange}
              options={competenceOptions.filter(
                (option) => !(type === "create" ? CreateContext.formData : profile).competences.includes(option.value),
              )}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  paddingTop: "2px",
                  paddingBottom: "2px",
                  backgroundColor: "white",
                  // borderColor: state.isFocused ? "#93a84f" : "#93a84f",
                  position: "relative",
                  zIndex: 3,
                }),
                option: (provided, state) => ({
                  ...provided,
                  backgroundColor: state.isSelected ? "rgba(147, 168, 76, 0.7)" : "white",
                  color: state.isSelected ? "white" : "black",
                  borderRadius: "6px",
                  "&:hover": {
                    backgroundColor: "rgba(147, 168, 76, 0.5)",
                  },
                }),
              }}
            />
          </div>
        )}

        <div className="bg-[#F5F7EE] mt-2 px-4 py-2 h-40 rounded">
          <div className="text-start py-1 text-chicago-700">{TextData.profile.sections.competences.selectedLabel}</div>
          <div className="flex flex-row flex-wrap gap-2">
            {competences &&
              competences.length > 0 &&
              (type === "create" ? CreateContext.formData : profile).competences?.map((competence, index) => {
                const currentCompetence = competences.find((element) => element._id === competence)
                return (
                  <div className="flex items-center bg-white h-8 rounded px-1" key={index}>
                    <p id="competence" className="">
                      {currentCompetence
                        ? profile.cvLanguage === "fr"
                          ? currentCompetence.competenceName
                          : currentCompetence.competenceName_en || currentCompetence.competenceName
                        : ""}
                    </p>
                    <button
                      style={{ zIndex: 0 }}
                      className="px-2 "
                      type="button"
                      id="suppcomp"
                      onClick={(e) => deleteCompetence(e, index)}
                    >
                      <svg className={`w-4 h-6`} viewBox="0 0 10 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M1.43707 10.875C1.43707 11.5625 1.99215 12.125 2.67059 12.125H7.60465C8.28309 12.125 8.83817 11.5625 8.83817 10.875V3.375H1.43707V10.875ZM9.45493 1.5H7.29627L6.67952 0.875H3.59572L2.97897 1.5H0.820312V2.75H9.45493V1.5Z"
                          fill="#FF0000"
                        />
                      </svg>
                    </button>
                  </div>
                )
              })}
          </div>
        </div>
      </fieldset>
    </div>
  )
}

export default Competence
