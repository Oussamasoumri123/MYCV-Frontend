import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus } from "lucide-react"
import '../shared/DashStyle.css';
import Swal from "sweetalert2";
import axios from "../../httpCommon";
import BilingualCreationInput from "./BilingualCreationInput";
import BilingualUpdateInput from "./BilingualUpdateInput";

const ParametreMetier = ({ isOpen, searchKeyword }) => {
    const [metiers, setMetiers] = useState([]);
    const [newMetierName, setNewMetierName] = useState({ fr: "", en: "" });
    const [showExistingAlert, setShowExistingAlert] = useState(false);
    const [isLoading, setIsLoading] = useState(false)
    const createInput = useRef(null)

    const fetchMetiers = async (signal) => {
        try {
            const response = searchKeyword.length
                ? await axios.get(`/metier/getAllMetiers?search=${searchKeyword}`, { signal })
                : await axios.get('/metier/getAllMetiers');
            setMetiers(response.data);
            setIsLoading(false)
        } catch (error) {
            setIsLoading(false)
            if (error.name !== 'CanceledError')
                console.error('Error fetching métiers:', error);
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true)
        fetchMetiers(signal);
        return () => {
            controller.abort("fetching new data")
        }
    }, [searchKeyword]);

    async function deleteMetierHandling(id) {
        try {
            const response = await axios.delete(`/metier/deleteMetierById/${id}`);
            if (response.status === 200) {
                console.log('Métier deleted successfully');
                fetchMetiers();
            } else {
                console.error('Failed to delete métier');
            }
        } catch (error) {
            console.error('An error occurred while deleting métier:', error.message);
        }
    }

    const handleSuppressionConfirmation = async (id) => {
        Swal.fire({
            html: '<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir supprimer ce métier ? </h1> <br/> <h1 style="font-size: 14px;"> Attention, ce métier sera définitivement supprimé! </h1>  <br/>',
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
                deleteMetierHandling(id)
                let timerInterval;
                Swal.fire({
                    html: '<h1 style="font-size: 23px;">Métier Supprimé avec succés </h1> ',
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

    async function handleMetierCreate() {
        try {
            const response = await axios.post('/metier/createMetier', { metierName: newMetierName.fr, metierName_en: newMetierName.en });
            if (response.status === 201) {
                console.log('Métier created successfully');
                fetchMetiers();
                createInput.current.reset()
            } else {
                console.error('Failed to create métier');
            }
        } catch (error) {
            setShowExistingAlert(true)
            console.error('An error occurred while creating métier:', error);
        }
    }

    async function handleMetierUpdate(id, metierNames) {
        try {
            const response = await axios.put(`/metier/updateMetierById/${id}`, { metierName: metierNames.fr, metierName_en: metierNames.en });
            if (response.status === 200) {
                console.log('Métier updated successfully');
                fetchMetiers();
            } else {
                console.error('Failed to update métier');
            }
        } catch (error) {
            console.error('An error occurred while updating métier:', error.message);
        }
    }

    const handleSaveEdit = (_id, metierNames) => {
        handleMetierUpdate(_id, metierNames);
    };
    const handleCreateInputChange = useCallback((values) => {
        setNewMetierName(values);
        setShowExistingAlert(false);
    }, [])
    if (!isOpen) return <></>
    return (
        <div className={`flex flex-col h-full w-full`}>
            {!isLoading ?
                (<div className="flex flex-col w-full">
                    <div className="flex mt-5">
                        <div className="flex flex-col gap-y-1 w-fit grow max-w-full">
                            <label htmlFor="metierName" className="text-xs text-[#5D5C5C]">Ajouter un métier</label>
                            <div className="flex gap-x-2">
                                <BilingualCreationInput ref={createInput} name="metierName" onKeyDown={(e) => {
                                    if (e.key === 'Enter' && newMetierName.en.length && newMetierName.fr.length) {
                                        handleMetierCreate();
                                    }
                                }} onChange={handleCreateInputChange} />
                                <button disabled={!newMetierName.en.length || !newMetierName.fr.length}
                                    className="h-full [aspect-ratio:1] flex-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed justify-center rounded-lg border border-gray-300 text-xs text-gray-700 bg-white"
                                    onClick={handleMetierCreate}
                                >
                                    <Plus size={18} className="text-neutral-800" />
                                </button>
                            </div>
                            {showExistingAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-px font-semibold">Ce métier existe déja ! </p> </div>}
                        </div>
                    </div>
                    <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                        {metiers?.message?.map((metier, index) => (
                            <BilingualUpdateInput key={metier.id} defaultValues={{ en: metier.metierName_en, fr: metier.metierName }} onEdit={handleSaveEdit} name="metierName" _id={metier.id} onDelete={handleSuppressionConfirmation} />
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

export default ParametreMetier;
