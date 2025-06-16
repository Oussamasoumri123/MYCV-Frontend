import React, { useEffect, useState } from 'react';
import { ChevronsUpDown, ChevronsDownUp } from "lucide-react";
import axios from "../../../httpCommon";

const ExpertiseMetierMultiSelect = ({ 
    paramName, 
    searchKeyword, 
    setPostData, 
    postData,
    initialSelectedExpertises = []
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [availableExpertises, setAvailableExpertises] = useState([]);
    const [initialized, setInitialized] = useState(false);

    // Initialize selection on mount
    useEffect(() => {
        if (!initialized && initialSelectedExpertises.length > 0) {
            setPostData(prev => ({
                ...prev,
                expertisesMetiers: [...initialSelectedExpertises]
            }));
            setInitialized(true);
        }
    }, [initialSelectedExpertises, initialized, setPostData]);

    const fetchExpertises = async (signal) => {
        try {
            setIsLoading(true);
            const response = await axios.get(
                searchKeyword?.length
                    ? `/expertiseMetier/getAllExpertiseMetiers?search=${searchKeyword}`
                    : '/expertiseMetier/getAllExpertiseMetiers',
                { signal }
            );
            setAvailableExpertises(response.data.expertiseMetiers || []);
        } catch (error) {
            if (error.name !== 'CanceledError') {
                console.error('Error fetching expertises:', error);
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        fetchExpertises(controller.signal);
        return () => controller.abort();
    }, [searchKeyword]);

    const toggleExpertise = (expertiseId) => {
        setPostData(prev => {
            const currentSelection = prev.expertisesMetiers || [];
            const newSelection = currentSelection.includes(expertiseId)
                ? currentSelection.filter(id => id !== expertiseId)
                : [...currentSelection, expertiseId];
            
            return {
                ...prev,
                expertisesMetiers: newSelection
            };
        });
    };

    const isSelected = (expertiseId) => {
        return postData.expertisesMetiers?.includes(expertiseId);
    };

    if (!(paramName === "Tous les paramètres" || paramName === "expertise_metier")) {
        return null;
    }

    return (
        <div className="flex w-full flex-col">
            <button 
                style={{ backgroundColor: isOpen ? "rgb(239,241,233,0.5)" : "white" }} 
                className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW`}
            >
                <div onClick={() => setIsOpen(!isOpen)} className="flex items-center w-full gap-x-3 cursor-pointer">
                    {!isOpen ? (
                        <ChevronsUpDown size={22} className="text-gray-700 relative top-px" />
                    ) : (
                        <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />
                    )}
                    <h2 className="text-sm text-gray-700 font-bold">Expertises Métiers</h2>
                    <span className="text-xs text-gray-500 ml-auto">
                        {postData.expertisesMetiers?.length || 0} sélectionné(s)
                    </span>
                </div>

                {isOpen && (
                    <div className="flex flex-col h-full w-full">
                        {isLoading ? (
                            <div className="flex justify-center py-4">
                                <div className="flex space-x-2 animate-pulse">
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                    <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col w-full">
                                <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2 gap-2">
                                    {availableExpertises.map((expertise) => {
                                        const selected = isSelected(expertise._id);
                                        return (
                                            <div
                                                key={expertise._id}
                                                onClick={() => toggleExpertise(expertise._id)}
                                                className={`border ${
                                                    selected
                                                        ? "border-greenTW bg-greenTW text-white" 
                                                        : "border-[#D6D6D6] bg-white text-gray-700"
                                                } flex items-center cursor-pointer px-3 py-1 text-xs font-semibold rounded-md space-x-2 duration-200`}
                                            >
                                                <span className="font-normal">
                                                    {expertise.expertiseName}
                                                </span>
                                                {selected && (
                                                    <span className="ml-2">✓</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                {availableExpertises.length === 0 && (
                                    <p className="text-sm text-gray-500 text-center py-2">
                                        Aucune expertise trouvée
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </button>
        </div>
    );
};

export default ExpertiseMetierMultiSelect;