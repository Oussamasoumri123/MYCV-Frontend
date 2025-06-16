import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus, X, Check } from "lucide-react";
import '../shared/DashStyle.css';
import { ReactComponent as DeleteIcon } from "../../assets/SVGs/delete.svg"
import { ReactComponent as EditIcon } from "../../assets/SVGs/edit.svg"
import Swal from "sweetalert2";
import axios from "../../httpCommon";
import BilingualCreationInput from "./BilingualCreationInput";
import BilingualUpdateInput from "./BilingualUpdateInput";


const ParametreCompetence = ({ isOpen, searchKeyword }) => {
    const [competences, setCompetences] = useState([]);
    const [newCompetenceName, setNewCompetenceName] = useState({ en: "", fr: "" });
    const [showExistingAlert, setShowExistingAlert] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const createInput = useRef(null)

    const fetchCompetence = async (signal) => {
        try {
            const response = searchKeyword.length
                ? await axios.get(`/competence/getAllCompetences?search=${searchKeyword}`, { signal })
                : await axios.get('/competence/getAllCompetences')
            setCompetences(response.data);
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            if (error.name !== 'CanceledError')
                console.error('Error fetching competences:', error);
        }
    };

    useEffect(() => {

        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true)
        fetchCompetence(signal);
        return () => {
            controller.abort("fetching new data")
        }
    }, [searchKeyword]);

    const deleteCompetenceHandling = async (id) => {
        try {
            const response = await axios.delete(`/competence/deleteCompetence/${id}`);
            if (response.status === 200) {
                console.log('Competence deleted successfully');
                fetchCompetence();
            } else {
                console.error('Failed to delete competence');
            }
        } catch (error) {
            console.error('An error occurred while deleting competence:', error.message);
        }
    }
    const handleSuppressionConfirmation = async (id) => {
        Swal.fire({
            html: '<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir supprimer cette compétence ? </h1> <br/> <h1 style="font-size: 14px;"> Attention, cette compétence sera définitivement supprimée! </h1>  <br/>',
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
                deleteCompetenceHandling(id)
                let timerInterval;
                Swal.fire({
                    html: '<h1 style="font-size: 23px;">Compétence Supprimée avec succés </h1> ',
                    timer: 500,
                    timerProgressBar: true,
                    showConfirmButton: false,
                    willClose: () => {
                        clearInterval(timerInterval);
                    },
                    icon: "success"
                });
            }
        });
    }

    const handleCompetenceCreate = async () => {
        try {
            const response = await axios.post('/competence/createCompetence', { competenceName: newCompetenceName.fr, competenceName_en: newCompetenceName.en });
            if (response.status === 201) {
                console.log('Competence created successfully');
                fetchCompetence();
                createInput.current.reset()
            } else {
                console.error('Failed to create competence');
            }
        } catch (error) {
            setShowExistingAlert(true)
            console.error('An error occurred while creating competence:', error.message);
        }
    }

    const handleCompetenceUpdate = async (id, names) => {
        try {
            const response = await axios.put(`/competence/updateCompetence/${id}`, { competenceName: names.fr, competenceName_en: names.en });
            if (response.status === 200) {
                console.log('Competence updated successfully');
                fetchCompetence();
            } else {
                console.error('Failed to update competence');
            }
        } catch (error) {
            console.error('An error occurred while updating competence:', error.message);
        }
    }

    const handleSaveEdit = (_id, names) => {
        handleCompetenceUpdate(_id, names);
    };
    const handleCreateInputChange = useCallback((values) => {
        setNewCompetenceName(values);
        setShowExistingAlert(false);
    }, [])
    if (!isOpen) return <></>
    return (
        <div className={`flex flex-col h-full w-full`}>
            {!isLoading ?
                (<div className="flex flex-col w-full">
                    <div className="flex mt-5">
                        <div className="flex flex-col gap-y-1 w-fit grow max-w-full">
                            <label htmlFor="competenceName" className="text-xs text-[#5D5C5C]">Ajouter une compétence</label>
                            <div className="flex gap-x-2">
                                <BilingualCreationInput ref={createInput} name="metierName" onKeyDown={(e) => {
                                    if (e.key === 'Enter' && newCompetenceName.en.length && newCompetenceName.fr.length) {
                                        handleCompetenceCreate();
                                    }
                                }} onChange={handleCreateInputChange} />
                                <button disabled={!newCompetenceName.en.length || !newCompetenceName.fr.length}
                                        className="h-full [aspect-ratio:1] flex-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed justify-center rounded-lg border border-gray-300 text-xs text-gray-700 bg-white"
                                        onClick={handleCompetenceCreate}
                                >
                                    <Plus size={18} className="text-neutral-800" />
                                </button>
                            </div>
                            {showExistingAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-px font-semibold">Cette compétence existe déja ! </p> </div>}
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                        {competences?.competences?.map((competence) => (
                            <BilingualUpdateInput key={competence._id} defaultValues={{ en: competence.competenceName_en, fr: competence.competenceName }} onEdit={handleSaveEdit} name="competenceName" _id={competence._id} onDelete={handleSuppressionConfirmation} />
                        ))}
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
        </div>
    );
}

export default ParametreCompetence;
