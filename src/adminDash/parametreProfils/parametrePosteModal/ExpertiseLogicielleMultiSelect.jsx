import React, { useEffect, useState } from 'react'
import { ChevronsUpDown, ChevronsDownUp } from "lucide-react";
import axios from "../../../httpCommon";


const ExpertiseLogicielleMultiSelect = ({ paramName, searchKeyword, setPostData, postData }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [expertises, setExpertises] = useState([])
    const fetchExpertise = async (signal) => {
        try {
            const response = searchKeyword?.length
                ? await axios.get(`/expertiseLogicielle/getAllExpertiseLogicielles?search=${searchKeyword}`, { signal })
                : await axios.get('/expertiseLogicielle/getAllExpertiseLogicielles');
            setExpertises(response.data.expertiseLogicielles);
            setIsLoading(false)

        } catch (error) {
            setIsLoading(false)
            if (error.name !== 'CanceledError')
                console.error('Error fetching expertise:', error);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true)
        fetchExpertise(signal);
        return () => {
            controller.abort("fetching new data")
        }
    }, [searchKeyword]);
    const toggleOption = (id) => {
        if (postData.expertisesLogicielles.includes(id))
            setPostData({ ...postData, expertisesLogicielles: postData.expertisesLogicielles.filter((element) => element !== id) })
        else setPostData({ ...postData, expertisesLogicielles: [...postData.expertisesLogicielles, id] })
    }
    return <>
        {(paramName === "Tous les paramètres" || paramName === "expertise_logicielle") && <div className="flex w-full flex-col">
            <button style={{ backgroundColor: isOpen ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                <div onClick={() => setIsOpen(!isOpen)} className="flex items-center w-full gap-x-3 cursor-pointer">
                    {!isOpen ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                    <h2 className="text-sm text-gray-700 font-bold">Expertises Logicielles</h2>
                </div>
                {(isOpen) && <div className={`flex flex-col h-full w-full`}>
                    {!isLoading ?
                        (<div className="flex flex-col w-full">
                            <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                                {expertises?.map((expertise, index) => {
                                    return (
                                        <div key={index} onClick={() => toggleOption(expertise._id)} className={`border ${postData.expertisesLogicielles.includes(expertise._id) ? "border-greenTW bg-greenTW text-white" : "border-[#D6D6D6] bg-white text-gray-700"} flex items-center cursor-pointer mx-2 my-1 px-3 py-1 text-xs font-semibold rounded-md space-x-2 duration-200 `}>
                                            <span className="text-md font-normal mr-2">{expertise.expertiseName}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>) : (
                            <div className="flex justify-center">
                                <div className="flex space-x-2 animate-pulse">
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                </div>
                            </div>
                        )}
                </div>}
            </button>
        </div>}
    </>
}

export default ExpertiseLogicielleMultiSelect