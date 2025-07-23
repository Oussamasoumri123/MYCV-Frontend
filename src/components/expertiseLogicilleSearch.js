"use client"

import { useContext } from "react"
import { useDispatch, useSelector } from "react-redux"
import { profileActions } from "../Redux/profileReducer"
import TextData from "../static/fr.json"
import Select from "react-select"
import { CreateProfileContext } from "./../pages/CreateProfileLayout"
const ExpertiseLogicielle = (props) => {
  const type = props.type
  const expertiseLogicielles = props.expertiseLogicielle // This prop will now receive all available expertises
  const isSearchable = true
  const dispatch = useDispatch()
  const profile = useSelector((state) => state.profil)
  const CreateContext = useContext(CreateProfileContext)

  /**
   * @author Dorsaf Elhamedi
   * Créer la liste d'options Logicielles pour le composant Select à partir de la liste des experttises logicielles envoyée dans props.
   */
  const SelectOptions = expertiseLogicielles.map((expertiseLogicielle) => ({
    value: expertiseLogicielle._id,
    label:
      profile.cvLanguage === "fr"
        ? expertiseLogicielle.expertiseName
        : expertiseLogicielle.expertiseName_en || expertiseLogicielle.expertiseName,
  }))

  /**
   *@author Dorsaf Elhamedi
   * Ajout de l'expertise sélectionnée au profil dans Redux.
   */
  const handleSelectChange = (selectedOption) => {
    if (selectedOption.value) {
      if (type === "create") {
        CreateContext.handleChangeFormData("expLogicielles", [
          ...CreateContext.formData.expLogicielles,
          selectedOption.value,
        ])
      }
      dispatch(profileActions.addExpLog(selectedOption.value))
    }
  }

  const deleteExpertise = (e, index) => {
    e.preventDefault()
    if (type === "create") {
      // Create a new array to ensure immutability with handleChangeFormData
      const newExpLogicielles = [...CreateContext.formData.expLogicielles]
      newExpLogicielles.splice(index, 1)
      CreateContext.handleChangeFormData("expLogicielles", newExpLogicielles)
    }
    dispatch(profileActions.deleteExpLog({ index }))
  }
  return (
    <div className="bg-white  mb-4 w-full md:rounded-[35px]">
      <fieldset>
        <legend className="text-start text-chicago-700 font-semibold pb-1 text-sm">
          {TextData.profile.sections.expLogicielles.title}
        </legend>
        {(type === "create" ? CreateContext.formData : profile).expLogicielles.length < 6 && (
          <div className="flex flex-row flex-wrap ">
            {/*
              @author Dorsaf Elhamedi
              *Utilisation du composant Select-React, intégrant la liste des expertises, avec la possibilité de rechercher un nom de l'expertise.
            */}
            <Select
              className="basic-single w-full mb-3  outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
              classNamePrefix="select"
              defaultValue={SelectOptions.length > 0 ? "Select expertise" : null} // Re-added defaultValue
              isSearchable={isSearchable}
              name="color"
              onChange={handleSelectChange}
              options={SelectOptions.filter(
                // Re-enabled filter
                (option) =>
                  !(type === "create" ? CreateContext.formData.expLogicielles : profile.expLogicielles).includes(
                    option.value,
                  ),
              )}
              styles={{
                control: (provided, state) => ({
                  ...provided,
                  backgroundColor: "white",
                  paddingTop: "2px",
                  paddingBottom: "2px",
                  // borderColor:state.isFocused ? '#93a84f' : '#93a84f',
                  position: "relative",
                  zIndex: 0,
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

        <div className="bg-[#F5F7EE] px-4 py-2 min-h-[96px] rounded">
          <div className="text-start py-1 text-chicago-700">
            {TextData.profile.sections.expLogicielles.expLogiciellesSelected}
          </div>
          <div className="flex flex-row flex-wrap gap-2">
            {expertiseLogicielles &&
              expertiseLogicielles.length > 0 &&
              (type === "create" ? CreateContext.formData.expLogicielles : profile.expLogicielles)?.map(
                // Renamed parameter to clarify it's an ID
                (selectedExpertiseId, index) => {
                  // Corrected: Always find the full object from the 'expertiseLogicielles' prop
                  const currentExpertise = expertiseLogicielles.find((element) => element._id === selectedExpertiseId)
                  return (
                    <div className="flex items-center bg-white h-8 rounded px-1" key={index}>
                      <p id="expertiseLogicielle" className="">
                        {currentExpertise
                          ? profile.cvLanguage === "fr"
                            ? currentExpertise.expertiseName
                            : currentExpertise.expertiseName_en || currentExpertise.expertiseName
                          : ""}
                      </p>
                      <button
                        style={{ zIndex: 0 }}
                        className="px-2 "
                        type="button"
                        id="suppcomp"
                        onClick={(e) => deleteExpertise(e, index)}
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
                },
              )}
          </div>
        </div>
      </fieldset>
    </div>
  )
}

export default ExpertiseLogicielle
