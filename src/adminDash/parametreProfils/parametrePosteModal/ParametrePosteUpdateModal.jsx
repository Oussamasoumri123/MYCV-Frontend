import React, { useState, useEffect, useCallback, useRef } from 'react';
import Modal from 'react-modal';
import CompetencesMultiSelect from './CompetencesMultiSelect';
import ExpertiseMetierMultiSelect from './ExpertiseMetierMutliSelect';
import ExpertiseLogicielleMultiSelect from './ExpertiseLogicielleMultiSelect';
import ExpertiseTechniqueMultiSelect from './ExpertiseTechniqueMutliSelect';
import ParametreProfilFilters from '../ParametreProfilFilters';
import axios from "../../../httpCommon";
import BilingualCreationInput from "./../BilingualCreationInput";

const ParametrePosteUpdateModal = ({ onClose, poste, fetchPoste }) => {
    const [postData, setPostData] = useState({
        posteName: poste.posteName || '',
        posteName_en: poste.posteName_en || '',
        competences: Array.isArray(poste.competences) ? [...poste.competences] : [],
        expertisesMetiers: Array.isArray(poste.expertisesMetiers) ? [...poste.expertisesMetiers] : [],
        expertisesTechniques: Array.isArray(poste.expertisesTechniques) ? [...poste.expertisesTechniques] : [],
        expertisesLogicielles: Array.isArray(poste.expertisesLogicielles) ? [...poste.expertisesLogicielles] : []
    });

    const [showExistingPosteAlert, setShowExistingPosteAlert] = useState(false);
    const container = useRef(null);
    const createInput = useRef(null);

    useEffect(() => {
        console.log("Initialized postData with competences:", postData.competences);
    }, []);

    const handleUpdatePoste = async () => {
        try {
            const response = await axios.put(`/poste/updatePoste/${poste._id}`, postData);
            if (response.data.success) {
                await fetchPoste();
                onClose();
            }
        } catch (error) {
            console.error('Update error:', error);
            setShowExistingPosteAlert(true);
            container.current?.scroll({ top: 0, behavior: "smooth" });
        }
    };

    const initialValue = {
        nom_parametre: "Tous les paramètres",
        competence: "",
        expertise_metier: "",
        expertise_technique: "",
        expertise_logicielle: ""
    };
    const [filter, setFilter] = useState(initialValue);

    const handleCreateInputChange = useCallback((values) => {
        setPostData(prev => ({ 
            ...prev, 
            posteName: values.fr, 
            posteName_en: values.en 
        }));
        setShowExistingPosteAlert(false);
    }, []);

    return (
        <Modal
            isOpen={true}
            onRequestClose={onClose}
            contentLabel="Modifier le poste"
            style={{
                overlay: { backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1000 },
                content: {
                    width: '90%',
                    height: 'auto',
                    margin: 'auto',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    padding: '10px 5px 10px 5px',
                    overflow: 'hidden',
                }
            }}
        >
            <div ref={container} className="modal-content px-4 flex-1 h-full gap-y-5 flex flex-col" 
                style={{ overflowY: 'auto', overflowX: 'hidden' }}>
                
                <div className='flex items-center justify-center w-full mt-2'>
                    <h2 className='text-lg font-semibold text-[#303633]'>Modifier une poste</h2>
                </div>

                <div className="flex flex-col gap-y-1 max-w-full">
                    <label className="text-sm text-[#5D5C5C]">Nom de la poste</label>
                    <div className="flex gap-x-2">
                        <BilingualCreationInput 
                            defaultValues={{ fr: postData.posteName, en: postData.posteName_en }} 
                            ref={createInput} 
                            onChange={handleCreateInputChange} 
                        />
                    </div>
                    {showExistingPosteAlert && (
                        <div className="flex justify-start">
                            <p className="text-xs text-red-500 mt-px font-semibold">Ce poste existe déjà!</p>
                        </div>
                    )}
                </div>
                
                <ParametreProfilFilters 
                    inPopup={true} 
                    initialValue={initialValue} 
                    filter={filter} 
                    setFilter={setFilter} 
                />
                
                <CompetencesMultiSelect 
                    setPostData={setPostData} 
                    postData={postData} 
                    paramName={filter.nom_parametre} 
                    searchKeyword={filter.competence} 
                    initialSelectedCompetences={poste.competences || []}
                />
                
                <ExpertiseMetierMultiSelect 
                    setPostData={setPostData} 
                    postData={postData} 
                    paramName={filter.nom_parametre} 
                    searchKeyword={filter.expertise_metier} 
                />
                
                <ExpertiseTechniqueMultiSelect 
                    setPostData={setPostData} 
                    postData={postData} 
                    paramName={filter.nom_parametre} 
                    searchKeyword={filter.expertise_technique} 
                />
                
                <ExpertiseLogicielleMultiSelect 
                    setPostData={setPostData} 
                    postData={postData} 
                    paramName={filter.nom_parametre} 
                    searchKeyword={filter.expertise_logicielle} 
                />
                
                <div className='mt-auto pt-10 pb-5 w-full flex items-center gap-x-3 justify-end'>
                    <button 
                        onClick={onClose} 
                        className='bg-white border-2 border-greenTW text-greenTW h-8 w-24 rounded-md flex items-center justify-center'
                    >
                        <p className='text-xs'>Annuler</p>
                    </button>
                    <button 
                        disabled={!postData.posteName || !postData.posteName_en} 
                        onClick={handleUpdatePoste} 
                        className='bg-greenTW disabled:opacity-50 disabled:cursor-not-allowed border-2 border-greenTW text-white h-8 w-24 rounded-md flex items-center justify-center'
                    >
                        <p className='text-xs'>Confirmer</p>
                    </button>
                </div>
            </div>
        </Modal>
    );
};

export default ParametrePosteUpdateModal;