import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus } from "lucide-react";
import '../shared/DashStyle.css';
import Swal from "sweetalert2";
import axios from "../../httpCommon";
import BilingualCreationInput from "./BilingualCreationInput";
import BilingualUpdateInput from "./BilingualUpdateInput";


const ParametreGrade = ({ isOpen, searchKeyword }) => {
    const [grades, setGrades] = useState([]);
    const [newGradeName, setNewGradeName] = useState({ en: "", fr: "" });
    const [showExistingAlert, setShowExistingAlert] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const createInput = useRef(null)

    const fetchGrades = async (signal) => {
        try {
            const response = searchKeyword.length
                ? await axios.get(`/grade/getAllGrades?search=${searchKeyword}`, { signal })
                : await axios.get('/grade/getAllGrades')
            setGrades(response.data);
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            if (error.name !== 'CanceledError')
                console.error('Error fetching grades:', error);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true)
        fetchGrades(signal);
        return () => {
            controller.abort("fetching new data")
        }
    }, [searchKeyword]);

    async function deleteGradeHandling(id) {
        try {
            const response = await axios.delete(`/grade/deleteGradeById/${id}`);
            if (response.status === 200) {
                console.log('Grade deleted successfully');
                fetchGrades();
            } else {
                console.error('Failed to delete grade');
            }
        } catch (error) {
            console.error('An error occurred while deleting grade:', error.message);
        }
    }

    const handleSuppressionConfirmation = async (id) => {
        
        Swal.fire({
            html: '<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir supprimer ce grade ? </h1> <br/> <h1 style="font-size: 14px;"> Attention, ce grade sera définitivement supprimé! </h1>  <br/>',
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
                deleteGradeHandling(id)
                let timerInterval;
                Swal.fire({
                    html: '<h1 style="font-size: 23px;">Grade Supprimé avec succés </h1> ',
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

    async function handleGradeCreate() {
        try {
            const response = await axios.post('/grade/createGrade', { gradeName: newGradeName.fr, gradeName_en: newGradeName.en });
            if (response.status === 201) {
                console.log('Grade created successfully');
                fetchGrades();
                createInput.current.reset()
            } else {
                console.error('Failed to create grade');
            }
        } catch (error) {
            setShowExistingAlert(true)
            console.error('An error occurred while creating grade:', error.message);
        }
    }

    async function handleGradeUpdate(id, gradeNames) {
        try {
            const response = await axios.put(`/grade/updateGradeById/${id}`, { gradeName: gradeNames.fr, gradeName_en: gradeNames.en });
            if (response.status === 200) {
                console.log('Grade updated successfully');
                fetchGrades();
            } else {
                console.error('Failed to update grade');
            }
        } catch (error) {
            console.error('An error occurred while updating grade:', error.message);
        }
    }

    const handleSaveEdit = (_id, gradeNames) => {
        handleGradeUpdate(_id, gradeNames);
    };
    const handleCreateInputChange = useCallback((values) => {
        setNewGradeName(values);
        setShowExistingAlert(false);
    }, [])
    if (!isOpen) return <></>
    return (
        <div className={`flex flex-col h-full w-full`}>
            {!isLoading ?
                (<div className="flex flex-col w-full">
                    <div className="flex mt-5">
                        <div className="flex flex-col gap-y-1 w-fit grow max-w-full">
                            <label htmlFor="gradeName" className="text-xs text-[#5D5C5C]">Ajouter un grade</label>
                            <div className="flex gap-x-2">
                                <BilingualCreationInput ref={createInput} name="gradeName" onKeyDown={(e) => {
                                    if (e.key === 'Enter' && newGradeName.en.length && newGradeName.fr.length) {
                                        handleGradeCreate();
                                    }
                                }} onChange={handleCreateInputChange} />

                                <button disabled={!newGradeName.en.length || !newGradeName.fr.length}
                                    className="h-full [aspect-ratio:1] flex-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed justify-center rounded-lg border border-gray-300 text-xs text-gray-700 bg-white"
                                    onClick={handleGradeCreate}
                                >
                                    <Plus size={18} className="text-neutral-800" />
                                </button>
                            </div>
                            {showExistingAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-px font-semibold">Ce grade existe déja ! </p> </div>}
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                        {grades?.message?.map((grade) => (
                            <BilingualUpdateInput key={grade.id}  defaultValues={{ en: grade.gradeName_en, fr: grade.gradeName }} onEdit={handleSaveEdit} name="gradeName" _id={grade.id} onDelete={handleSuppressionConfirmation} />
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

export default ParametreGrade;
