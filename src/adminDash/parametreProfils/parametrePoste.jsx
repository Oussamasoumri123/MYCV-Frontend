import React, { useState, useEffect, useRef, useCallback } from "react";
import { Plus } from "lucide-react";
import '../shared/DashStyle.css';
import { ReactComponent as DeleteIcon } from "../../assets/SVGs/delete.svg";
import { ReactComponent as EditIcon } from "../../assets/SVGs/edit.svg";
import Swal from 'sweetalert2';
import ParametrePosteCreateModal from "./parametrePosteModal/ParametrePosteCreateModal";
import ParametrePosteUpdateModal from "./parametrePosteModal/ParametrePosteUpdateModal";
import axios from "../../httpCommon";
import BilingualCreationInput from "./BilingualCreationInput";

const ParametrePoste = ({ isOpen, searchKeyword }) => {
    const [postes, setPostes] = useState([]);
    const [newPosteName, setNewPosteName] = useState({ fr: "", en: "" });
    const [editingPoste, setEditingPoste] = useState(null);
    const [showExistingPosteAlert, setShowExistingPosteAlert] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCreatingPost, setIsCreatingPost] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const createInput = useRef(null);

    const fetchPoste = async (signal) => {
        try {
            const response = searchKeyword
                ? await axios.get(`/poste/getAllPostes?search=${searchKeyword}`, { signal })
                : await axios.get('/poste/getAllPostes');
            setPostes(response.data.postes);
            setIsLoading(false);
        } catch (error) {
            setIsLoading(false);
            if (error.name !== 'CanceledError') {
                console.error('Error fetching poste:', error);
            }
        }
    };

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setIsLoading(true);
        fetchPoste(signal);
        return () => {
            controller.abort("fetching new data");
        };
    }, [searchKeyword]);

    const handleModalOpen = async (poste) => {
        try {
            setIsLoading(true);
            const response = await axios.get(`/poste/getPosteById/${poste._id}`);
            const fullPosteData = response.data.poste;
            console.log("Fetched poste with competences:", fullPosteData.competences);
            setEditingPoste(fullPosteData);
            setIsModalOpen(true);
        } catch (error) {
            console.error("Failed to fetch poste details:", error);
            Swal.fire({
                title: 'Erreur',
                text: 'Impossible de charger les détails du poste',
                icon: 'error'
            });
        } finally {
            setIsLoading(false);
        }
    };

    const deletePosteHandling = async (id) => {
        try {
            const response = await axios.delete(`/poste/deletePoste/${id}`);
            if (response.status === 200) {
                console.log('Poste deleted successfully');
                fetchPoste();
            }
        } catch (error) {
            console.error('Error deleting poste:', error);
        }
    };

    const handleSuppressionConfirmation = (id) => {
        Swal.fire({
            html: '<h1 style="font-size: 18px;">Êtes-vous certain de vouloir supprimer ce poste?</h1><br/><h1 style="font-size: 14px;">Attention, ce poste sera définitivement supprimé!</h1><br/>',
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#93a84c",
            cancelButtonColor: "#5c5c5c",
            cancelButtonText: "Non, annuler!",
            confirmButtonText: "Oui, supprimer!"
        }).then((result) => {
            if (result.isConfirmed) {
                deletePosteHandling(id);
                Swal.fire({
                    html: '<h1 style="font-size: 23px;">Poste Supprimé avec succès</h1>',
                    timer: 500,
                    timerProgressBar: true,
                    showConfirmButton: false,
                    icon: "success"
                });
            }
        });
    };

    const handleCreateInputChange = useCallback((values) => {
        setNewPosteName(values);
        setShowExistingPosteAlert(false);
    }, []);

    if (!isOpen) return null;

    return (
        <>
            <div className={`flex flex-col h-full w-full`}>
                {!isLoading ? (
                    <div className="flex flex-col w-full">
                        <div className="flex mt-5">
                            <div className="flex flex-col gap-y-1 w-fit grow max-w-full">
                                <label htmlFor="posteName" className="text-xs text-[#5D5C5C]">Ajouter un poste</label>
                                <div className="flex gap-x-2">
                                    <BilingualCreationInput 
                                        ref={createInput} 
                                        name="gradeName" 
                                        onKeyDown={() => {}} 
                                        onChange={handleCreateInputChange} 
                                    />
                                    <button 
                                        disabled={!newPosteName.en.length || !newPosteName.fr.length}
                                        className="h-full [aspect-ratio:1] flex-none flex items-center disabled:opacity-50 disabled:cursor-not-allowed justify-center rounded-lg border border-gray-300 text-xs text-gray-700 bg-white"
                                        onClick={() => setIsCreatingPost(newPosteName)}
                                    >
                                        <Plus size={18} className="text-neutral-800" />
                                    </button>
                                </div>
                                {showExistingPosteAlert && (
                                    <div className="flex justify-start">
                                        <p className="text-xs text-red-500 mt-px font-semibold">Ce poste existe déjà!</p>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-wrap w-full rounded-lg mt-4 bg-white items-start py-2">
                            {postes?.map((poste, index) => (
                                <div key={index} className="flex items-center cursor-pointer mx-2 my-1 px-2 h-7 text-xs font-semibold text-gray-700 rounded-md space-x-2 duration-200 bg-white border border-[#CED6B1]">
                                    <span className="text-md font-normal mr-2">{poste.posteName}</span>
                                    <EditIcon onClick={() => handleModalOpen(poste)} />
                                    <DeleteIcon onClick={() => handleSuppressionConfirmation(poste._id)} />
                                </div>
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

            {isModalOpen && editingPoste && (
                <ParametrePosteUpdateModal
                    poste={editingPoste}
                    onClose={() => {
                        setIsModalOpen(false);
                        fetchPoste();
                        setEditingPoste(null);
                    }}
                    fetchPoste={fetchPoste}
                />
            )}

            {isCreatingPost && (
                <ParametrePosteCreateModal
                    onClose={() => setIsCreatingPost('')}
                    posteName={newPosteName}
                    fetchPoste={fetchPoste}
                />
            )}
        </>
    );
};

export default ParametrePoste;