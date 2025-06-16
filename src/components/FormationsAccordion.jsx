import React, { useState } from 'react';
import TextData from "../static/fr.json";
import {useDispatch, useSelector} from "react-redux";

const FormationsAccordion = ({ formation, formationsLength, index, updateFormationsType, updateFormationsInfo, deleteFormation, type }) => {
  const [isFormationOpen, setIsFormationOpen] = useState(false);
  const dispatch = useDispatch();
  const profile = useSelector((state) => state.profil);
  const formationTypes = {
    fr: {
      highSch: "Baccalauréat",
      bachelor: "Licence",
      master: "Master",
      engineering: "Ingénierie",
      doctorate: "Doctorat",
    },
    eng: {
      highSch: "High School Diploma",
      bachelor: "Bachelor's Degree",
      master: "Master's Degree",
      engineering: "Engineering Degree",
      doctorate: "Doctorate",
    },
  };
  return (
          <div id={"formation"+index} className={` bg-white rounded-lg w-full my-2`}>
            <button
              onClick={() => setIsFormationOpen(!isFormationOpen)}
              className={`w-full flex  items-center justify-between gap-x-4 px-4 pt-4 pb-2 text-left text-sm font-medium hover:bg-opacity-90 focus:outline-none rounded-t-lg ${isFormationOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
            >
              <div className="flex justify-start items-center gap-x-2">
                <svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none"
                     xmlns="http://www.w3.org/2000/svg">
                  <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black"
                        strokeWidth="1.8" strokeLinecap="round"/>
                  <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black" strokeWidth="1.8"
                        strokeLinecap="round"/>
                </svg>
                <span
                  className="font-semibold text-lg">{TextData.profile.sections.formations.titleMin + " N° " + (index + 1)}</span>
              </div>
              <div className="flex justify-start ">
                { formationsLength > 1 ? (
                  <button
                    onClick={(e) => {
                       e.stopPropagation(); // Prevent the event from bubbling up to the parent button
                      deleteFormation(e, index);
                    }}
                    type="button"
                    className="bg-white border-2 border-[#FF0000]/50 py-1 px-2 rounded"
                  >
                    <svg className={`w-4 h-6`} viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M0.969401 13.8333C0.969401 14.75 1.71706 15.5 2.63086 15.5H9.27669C10.1905 15.5 10.9382 14.75 10.9382 13.8333V3.83333H0.969401V13.8333ZM11.7689 1.33333H8.86133L8.0306 0.5H3.87695L3.04622 1.33333H0.138672V3H11.7689V1.33333Z" fill="#FF0000" fill-opacity="0.5"/>
                    </svg>

                  </button>
                ) : (
                  ""
                )}
              </div>
            </button>
            {isFormationOpen && (
              <div className={`px-4 py-2 text-gray-700 rounded-b-lg`}>
                <div className={`flex ${type === "create" ? "flex-col":"flex-row"}  gap-4 mb-3`}>
                  <div className="w-full">
                    <label htmlFor={"typeFormation"}
                           className="text-start text-chicago-700 font-semibold pb-1 text-sm">{TextData.profile.sections.formations.typeLabel}</label>
                    <select
                      className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                      id="typeFormation"
                      value={formation.type}
                      onChange={(e) => {
                        updateFormationsType(e, index);
                      }}
                      required
                    >
                      <option value="" selected>
                        {/* Placeholder */}
                      </option>
                      {Object.entries(formationTypes[profile.cvLanguage]).map(([key, value]) => (
                        <option key={key} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>
                    <div className="w-full">
                    <label htmlFor={"libelleFormation"}
                           className="text-start text-chicago-700 font-semibold pb-1 text-sm">{TextData.profile.sections.formations.libellePlaceholder}</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border rounded-md border-neutral-300 outline-none text-neutral-700 duration-200 focus:ring ring-greenTW/70 ring-offset-1"
                      id="libelleFormation"
                      name="libelleFormation"
                      label={TextData.profile.sections.formations.libellePlaceholder}
                      value={formation.libelle}
                      onChange={(e) => updateFormationsInfo(e, index)}
                      required
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
       
  );
};

export default FormationsAccordion;
