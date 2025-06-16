import React, { useCallback, useRef, useState } from 'react'
import Modal from 'react-modal';
import CompetencesMultiSelect from './CompetencesMultiSelect';
import ExpertiseMetierMultiSelect from './ExpertiseMetierMutliSelect';
import ExpertiseLogicielleMultiSelect from './ExpertiseLogicielleMultiSelect';
import ExpertiseTechniqueMultiSelect from './ExpertiseTechniqueMutliSelect';
import ParametreProfilFilters from '../ParametreProfilFilters';
import axios from "../../../httpCommon";
import BilingualCreationInput from "./../BilingualCreationInput";

const ParametrePosteCreateModal = ({ onClose, posteName, fetchPoste }) => {
    const [postData, setPostData] = useState({ posteName: posteName.fr, posteName_en: posteName.en, expertisesMetiers: [], expertisesLogicielles: [], expertisesTechniques: [], competences: [] })
    const [showExistingPosteAlert, setShowExistingPosteAlert] = useState(false)
    const container = useRef(null)
    const createInput = useRef(null)

    async function handlePosteCreate() {
        try {
            const response = await axios.post('/poste/createPoste', postData);;
            if (response.status === 201) {
                console.log('Poste created successfully');
                fetchPoste();
                onClose()
            } else {
                console.error('Failed to create Poste');

            }
        } catch (error) {
            console.error('An error occurred while creating Poste:', error.message);
            setShowExistingPosteAlert(true)
            if (container.current)
                container.current.scroll({ top: 0, behavior: "smooth" })
        }
    }
    const initialValue = {
        nom_parametre: "Tous les paramètres",
        competence: "",
        expertise_metier: "",
        expertise_technique: "",
        expertise_logicielle: ""
    }
    const [filter, setFilter] = useState(initialValue)

    const handleCreateInputChange = useCallback((values) => {
        setPostData({ ...postData, posteName: values.fr, posteName_en: values.en });
        setShowExistingPosteAlert(false);
    }, [])

    return (
        <Modal
            isOpen={true}
            onRequestClose={onClose}
            contentLabel="Ajouter une poste"
            style={{
                overlay: {
                    backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    zIndex: 1000
                },
                content: {
                    width: '90%',
                    height: 'auto',
                    margin: 'auto',
                    border: '1px solid #ccc',
                    borderRadius: '10px',
                    paddingRight: '0px',
                    paddingLeft: '5px',
                    paddingTop: '10px',
                    paddingBottom: '10px',
                    overflow: 'hidden',
                }
            }}
        >
            <div ref={container} className="modal-content px-4 flex-1 h-full gap-y-5 flex flex-col" style={{ overflowY: 'auto', overflowX: 'hidden' }}>
                <div className='flex items-center justify-center w-full mt-2'>
                    <h2 className='text-lg font-semibold text-[#303633]'>Ajouter une poste</h2>
                </div>

                <div className="flex flex-col gap-y-1 max-w-full">
                    <label htmlFor="posteName" className="text-sm text-[#5D5C5C]">Nom de la poste</label>
                    <div className="flex gap-x-2">
                        <BilingualCreationInput defaultValues={{ en: posteName.en, fr: posteName.fr }} ref={createInput} name="posteName" onKeyDown={() => { }} onChange={handleCreateInputChange} />
                    </div>
                    {showExistingPosteAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-px font-semibold">Ce poste existe déja ! </p> </div>}
                </div>
                <ParametreProfilFilters inPopup={true} initialValue={initialValue} filter={filter} setFilter={setFilter} />
                <CompetencesMultiSelect setPostData={setPostData} postData={postData} paramName={filter.nom_parametre} searchKeyword={filter.competence} />
                <ExpertiseMetierMultiSelect setPostData={setPostData} postData={postData} paramName={filter.nom_parametre} searchKeyword={filter.expertise_metier} />
                <ExpertiseTechniqueMultiSelect setPostData={setPostData} postData={postData} paramName={filter.nom_parametre} searchKeyword={filter.expertise_technique} />
                <ExpertiseLogicielleMultiSelect setPostData={setPostData} postData={postData} paramName={filter.nom_parametre} searchKeyword={filter.expertise_logicielle} />
                <div className='mt-auto pt-10 pb-5 w-full flex items-center gap-x-3 justify-end'>
                    <button onClick={onClose} className='bg-white border-2 border-greenTW text-greenTW h-8 w-24 rounded-md flex items-center justify-center'>
                        <p className='text-xs'>Annuler</p>
                    </button>
                    <button disabled={!postData.posteName} onClick={handlePosteCreate} className='bg-greenTW disabled:opacity-50 disabled:cursor-not-allowed border-2 border-greenTW text-white h-8 w-24 rounded-md flex items-center justify-center'>
                        <p className='text-xs'>Confirmer</p>
                    </button>
                </div>
            </div>
        </Modal>
    )
}

export default ParametrePosteCreateModal