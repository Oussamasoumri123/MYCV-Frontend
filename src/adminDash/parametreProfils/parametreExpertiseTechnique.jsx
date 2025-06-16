import React, { useState, useEffect, useCallback, useRef } from "react";
import { Plus } from "lucide-react";
import '../shared/DashStyle.css';
import Swal from "sweetalert2";
import axios from "../../httpCommon";
import BilingualCreationInput from "./BilingualCreationInput";
import BilingualUpdateInput from "./BilingualUpdateInput";

const ParametreExpertiseTechnique = ({ isOpen, searchKeyword }) => {
    const [expertises, setExpertises] = useState([]);
    const [newExpertiseName, setNewExpertiseName] = useState({ en: "", fr: "" });
    const [showExistingAlert, setShowExistingAlert] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const createInput = useRef(null);

    const fetchExpertise = async (signal) => {
        try {
            const response = searchKeyword.length
                ? await axios.get(`/expertiseTechnique/getAllExpertiseTechniques?search=${searchKeyword}`, { signal })
                : await axios.get('/expertiseTechnique/getAllExpertiseTechniques');
            setExpertises(response.data.expertiseTechniques);
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            if (error.name !== 'CanceledError')
                console.error('Error fetching expertise technique:', error);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true);
        fetchExpertise(signal);
        return () => controller.abort("fetching new data");
    }, [searchKeyword]);

    async function deleteExpertiseHandling(id) {
        try {
            const response = await axios.delete(`/expertiseTechnique/deleteExpertiseTechnique/${id}`);
            if (response.status === 200) {
                console.log('Expertise technique deleted successfully');
                fetchExpertise();
            }
        } catch (error) {
            console.error('Error deleting expertise technique:', error.message);
        }
    }

    const handleSuppressionConfirmation = (id) => {
        Swal.fire({
            html: '<h1 style="font-size: 18px;">Êtes-vous certain de vouloir supprimer cette expertise ?</h1><br/><h1 style="font-size: 14px;">Attention, cette expertise sera définitivement supprimée!</h1><br/>',
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#93a84c",
            cancelButtonColor: "#5c5c5c",
            customClass: {
                confirmButton: 'swal-button-size',
                cancelButton: 'swal-button-size'
            },
            cancelButtonText: "Non, annuler!",
            confirmButtonText: "Oui, supprimer!"
        }).then((result) => {
            if (result.isConfirmed) {
                deleteExpertiseHandling(id);
                Swal.fire({
                    html: '<h1 style="font-size: 23px;">Expertise supprimée avec succès</h1>',
                    timer: 500,
                    timerProgressBar: true,
                    showConfirmButton: false,
                    icon: "success"
                });
            }
        });
    }

    async function handleExpertiseCreate() {
        try {
            const response = await axios.post('/expertiseTechnique/createExpertiseTechnique', {
                expertiseName: newExpertiseName.fr,
                expertiseName_en: newExpertiseName.en
            });
            if (response.status === 201) {
                console.log('Expertise technique created successfully');
                fetchExpertise();
                createInput.current.reset();
            }
        } catch (error) {
            console.error('Error creating expertise technique:', error.message);
            setShowExistingAlert(true);
        }
    }

    async function handleExpertiseUpdate(id, names) {
        try {
            const response = await axios.put(`/expertiseTechnique/updateExpertiseTechnique/${id}`, {
                expertiseName: names.fr,
                expertiseName_en: names.en
            });
            if (response.status === 200) {
                console.log('Expertise technique updated successfully');
                fetchExpertise();
            }
        } catch (error) {
            console.error('Error updating expertise technique:', error.message);
        }
    }

    const handleSaveEdit = (_id, names) => handleExpertiseUpdate(_id, names);
    const handleCreateInputChange = useCallback((values) => {
        setNewExpertiseName(values);
        setShowExistingAlert(false);
    }, []);

    if (!isOpen) return null;

    return (
        <div className="flex flex-col h-full w-full">
            {!isLoading ? (
                <div className="flex flex-col w-full">
                    <div className="flex mt-5">
                        <div className="flex flex-col gap-y-1 w-fit grow max-w-full">
                            <label htmlFor="expertiseName" className="text-xs text-[#5D5C5C]">Ajouter une expertise technique</label>
                            <div className="flex gap-x-2">
                                <BilingualCreationInput
                                    ref={createInput}
                                    name="expertiseName"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' && newExpertiseName.en && newExpertiseName.fr) {
                                            handleExpertiseCreate();
                                        }
                                    }}
                                    onChange={handleCreateInputChange}
                                />
                                <button
                                    disabled={!newExpertiseName.en || !newExpertiseName.fr}
                                    className="h-full [aspect-ratio:1] flex-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed justify-center rounded-lg border border-gray-300 text-xs text-gray-700 bg-white"
                                    onClick={handleExpertiseCreate}
                                >
                                    <Plus size={18} className="text-neutral-800" />
                                </button>
                            </div>
                            {showExistingAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-px font-semibold">Cette expertise existe déjà !</p></div>}
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                        {expertises.map((expertise) => (
                            <BilingualUpdateInput
                                key={expertise._id}
                                defaultValues={{ en: expertise.expertiseName_en, fr: expertise.expertiseName }}
                                onEdit={handleSaveEdit}
                                name="expertiseName"
                                _id={expertise._id}
                                onDelete={handleSuppressionConfirmation}
                            />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex justify-center">
                    <div className="flex space-x-2 animate-pulse">
                        <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                        <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                        <div className="w-3 h-3 bg-greenTW rounded-full"></div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ParametreExpertiseTechnique;
