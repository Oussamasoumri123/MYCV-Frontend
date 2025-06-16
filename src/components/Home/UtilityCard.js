import React from 'react';
import { ReactComponent as ServeIcon } from "./../../assets/SVGs/link.svg";
/*
@Author: Maryem ZAGHDOUDI
@Description: Card structure for the utility page
*/
const UtilityCard = ({ item }) => {

    return (
        <div>
            <div className="mb-6 flex flex-wrap">
            <div className="mb-6 ml-auto w-full shrink-0 grow-0 basis-auto px-3 md:mb-0 md:w-3/12">
              <div className="relative group block mb-6 overflow-hidden rounded-lg bg-cover bg-no-repeat shadow-lg dark:shadow-black/20">
                <img src={item.src} className="w-full h-48 object-cover transition-opacity group-hover:opacity-50" alt="Louvre" />
                <a href={item.url} target="_blank" rel="noreferrer">
                <div className="absolute top-0 right-0 bottom-0 left-0 h-full w-full overflow-hidden bg-fixed opacity-0 transition duration-300 ease-in-out hover:opacity-100 bg-[hsla(0,0%,98.4%,.15)]"></div>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="translate-y-8 transform opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100 ">
                        <ServeIcon
                            className="w-10 h-10 bg-gray-200 rounded p-2 m-2 shadow-md shadow-black/60 hover:shadow-black/80 transition-shadow duration-300 "
                        />
                      </div>
                  </div>
                </a>
              </div>
           </div>
            <div className="mb-6 mt-2 mr-auto w-full shrink-0 grow-0 basis-auto px-3 md:mb-0 md:w-9/12 xl:w-7/12">
              <h4 className="mb-3 text-xl font-bold">{item.title}</h4>
                <div className="mb-3 flex items-center justify-center text-sm font-medium text-danger dark:text-danger-500 md:justify-start">
                  {item.tag}
                </div>
                <p className="text-gray-700 dark:text-gray-700">{item.description}</p>
                </div>
            </div>
          </div>
    );
};
export default UtilityCard;
