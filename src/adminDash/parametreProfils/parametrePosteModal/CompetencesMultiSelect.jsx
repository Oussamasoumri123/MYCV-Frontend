import React, { useEffect, useState } from 'react';
import { ChevronsUpDown, ChevronsDownUp } from "lucide-react";
import axios from "../../../httpCommon";

const CompetencesMultiSelect = ({ 
    paramName, 
    searchKeyword, 
    setPostData, 
    postData,
    initialSelectedCompetences = []
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [availableCompetences, setAvailableCompetences] = useState([]);
    const [initialized, setInitialized] = useState(false);

    // Debug incoming props
    useEffect(() => {
        console.log("Initial selected competences (props):", initialSelectedCompetences);
        console.log("Current postData competences:", postData.competences);
    }, []);

    // Initialize selection on mount
    useEffect(() => {
        if (!initialized && initialSelectedCompetences.length > 0) {
            console.log("Initializing competences selection with:", initialSelectedCompetences);
            setPostData(prev => ({
                ...prev,
                competences: [...initialSelectedCompetences]
            }));
            setInitialized(true);
        }
    }, [initialSelectedCompetences, initialized, setPostData]);

    // Fetch competences
    const fetchCompetences = async (signal) => {
        try {
            setIsLoading(true);
            const response = await axios.get(
                searchKeyword 
                    ? `/competence/getAllCompetences?search=${searchKeyword}`
                    : '/competence/getAllCompetences',
                { signal }
            );

            const competences = response.data.competences || [];
            setAvailableCompetences(competences);
            
            console.log("Fetched competences with selection status:", 
                competences.map(c => ({
                    ...c,
                    isSelected: isSelected(c._id)
                }))
            );
        } catch (error) {
            if (error.name !== 'CanceledError') {
                console.error("Fetch error:", error);
            }
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        fetchCompetences(controller.signal);
        return () => controller.abort();
    }, [searchKeyword]);

    // Check if competence is selected
    const isSelected = (competenceId) => {
        return postData.competences?.some(id => id === competenceId);
    };

    // Toggle competence selection
    const toggleCompetence = (competenceId) => {
        setPostData(prev => {
            const currentSelection = prev.competences || [];
            const newSelection = currentSelection.includes(competenceId)
                ? currentSelection.filter(id => id !== competenceId)
                : [...currentSelection, competenceId];
            
            console.log("Competence selection changed:", {
                competenceId,
                action: currentSelection.includes(competenceId) ? "removed" : "added",
                newSelection
            });

            return {
                ...prev,
                competences: newSelection
            };
        });
    };

    // Debug render
    useEffect(() => {
        if (process.env.NODE_ENV === 'development') {
            console.log("Render - Available competences:", availableCompetences.length);
            console.log("Render - Selected competences:", postData.competences?.length);
            console.log("Render - Matching selected:", 
                availableCompetences.filter(c => isSelected(c._id)).map(c => c.competenceName)
            );
        }
    }, [availableCompetences, postData.competences]);

    if (!(paramName === "Tous les paramètres" || paramName === "competence")) {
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
                    <h2 className="text-sm text-gray-700 font-bold">Compétences</h2>
                    <span className="text-xs text-gray-500 ml-auto">
                        {postData.competences?.length || 0} sélectionné(s)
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
                                    {availableCompetences.map((competence) => {
                                        const selected = isSelected(competence._id);
                                        return (
                                            <div
                                                key={competence._id}
                                                onClick={() => toggleCompetence(competence._id)}
                                                className={`border ${
                                                    selected
                                                        ? "border-greenTW bg-greenTW text-white" 
                                                        : "border-[#D6D6D6] bg-white text-gray-700"
                                                } flex items-center cursor-pointer px-3 py-1 text-xs font-semibold rounded-md space-x-2 duration-200`}
                                            >
                                                <span className="font-normal">
                                                    {competence.competenceName}
                                                </span>
                                                {selected && (
                                                    <span className="ml-2">✓</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                                {availableCompetences.length === 0 && (
                                    <p className="text-sm text-gray-500 text-center py-2">
                                        Aucune compétence trouvée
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

export default CompetencesMultiSelect;