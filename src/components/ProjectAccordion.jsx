import TextData from "../static/fr.json";
import React, {useState} from "react";

const ProjectAccordion = ({
  index, projectsLength,i, deleteProjet, addProjet, children
                             }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div key={index}>
      <div id={"formation"+index} className={`rounded-lg w-full my-2 relative md:rounded-lg flex-col  overflow-hidden bg-white border-2 border-[#93A84C]`}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex  items-center justify-between gap-x-4 px-4 py-1 text-left text-sm font-medium hover:bg-opacity-90 focus:outline-none rounded-t-lg ${isOpen ? 'rounded-t-lg' : 'rounded-lg'}`}
        >
          <div className="w-full flex  items-center justify-between gap-x-4 px-4 py-1">
            <div className="flex items-center gap-x-2 ml-4 cursor-pointer">
              <svg className={`w-5 h-5`} viewBox="0 0 10 20" fill="none"
                   xmlns="http://www.w3.org/2000/svg">
                <path d="M8.97461 13.0608L4.65482 17.8608L0.99961 13.0608" stroke="black"
                      strokeWidth="1.8"
                      strokeLinecap="round"/>
                <path d="M1 6.86104L5.31979 2.06104L8.975 6.86104" stroke="black"
                      strokeWidth="1.8"
                      strokeLinecap="round"/>
              </svg>
              <label
                className=" pt-4 pb-4 w-full font-bold cursor-pointer"
                htmlFor={
                  "project" + (i + 1) + "exp" + (index + 1)
                }
              >
                {TextData.profile.expSignificatives.section
                    .projetNumberLabel + " " +
                  (i + 1)}
              </label>
            </div>
            <div className="flex flex-row gap-2 items-center">
              {projectsLength > 1 ? (
                <button
                  id="suppproj"
                  onClick={(e) =>{
                    e.stopPropagation();
                    deleteProjet(e, index, i)
                  }}
                  type="button"
                  className="bg-white border-2 border-[#FF0000]/50 py-1 px-2 rounded"
                >
                  <svg className={`w-4 h-6`} viewBox="0 0 12 16" fill="none"
                       xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M0.969401 13.8333C0.969401 14.75 1.71706 15.5 2.63086 15.5H9.27669C10.1905 15.5 10.9382 14.75 10.9382 13.8333V3.83333H0.969401V13.8333ZM11.7689 1.33333H8.86133L8.0306 0.5H3.87695L3.04622 1.33333H0.138672V3H11.7689V1.33333Z"
                      fill="#FF0000" fillOpacity="0.5"/>
                  </svg>

                </button>
              ) : (
                ""
              )}{" "}
              {i === projectsLength - 1 ? (
                <button
                  onClick={(e) =>
                  {e.stopPropagation();
                    addProjet(e, index)}
                  }
                  type="button"
                  id="addproject"
                  className="bg-white border-2 border-[#93A84C] font-bold py-2 px-2.5 rounded "
                >
                  <svg className={`w-4 h-4`} viewBox="0 0 11 11" fill="none"
                       xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7.19922 10.0612V6.31116H10.9375V3.81116H7.19922V0.0611572H4.70703V3.81116H0.96875V6.31116H4.70703V10.0612H7.19922Z"
                      fill="#93A84C"/>
                  </svg>
                </button>
              ) : (
                ""
              )}
            </div>
          </div>
        </button>
        {isOpen && (
          <div className={`px-4 py-2 text-gray-700 rounded-b-lg`}>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
export default ProjectAccordion;