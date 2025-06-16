import React, { useState, useEffect } from 'react';
import Modal from 'react-modal';
import '../shared/DashStyle.css';
import { Check, X, Save, Pencil } from "lucide-react";
import axios from "../../httpCommon";

const Modal_EditParametrePoste = ({ isOpen, onClose, posteID }) => {
    const [posteName, setPosteName] = useState('');
    const [posteEdit, setPosteEdit] = useState(null);
    const [competences, setCompetences] = useState([]);
    const [expertisesL, setExpertisesL] = useState([]);
    const [expertisesM, setExpertisesM] = useState([]);
    const [expertisesT, setExpertisesT] = useState([]);
    const [selectedCompetences, setSelectedCompetences] = useState([]);
    const [selectedExL, setSelectedExL] = useState([]);
    const [selectedExM, setSelectedExM] = useState([]);
    const [selectedExT, setSelectedExT] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchTermExL, setSearchTermExL] = useState('');
    const [searchTermExM, setSearchTermExM] = useState('');
    const [searchTermExT, setSearchTermExT] = useState('');
    const [showExistingPosteAlert, setShowExistingPosteAlert] = useState(false);

    const fetchCompetences = async () => {
        try {
            const response = await axios.get('/poste/getAllCompetences');
            setCompetences(response.data.competences);
        } catch (error) {
            console.error('Error fetching competences:', error);
        }
    };
    const fetchExpertiseL = async () => {
        try {
            const response = await axios.get('/poste/getAllExpsLogicielle');
            setExpertisesL(response.data.expsLogicielle);

        } catch (error) {
            console.error('Error fetching expertise:', error);
        }
    };
    const fetchExpertiseM = async () => {
        try {
            const response = await axios.get('/poste/getAllExpsMetier');
            setExpertisesM(response.data.expsMetier);

        } catch (error) {
            console.error('Error fetching expertise:', error);
        }
    };
    const fetchExpertiseT = async () => {
        try {
            const response = await axios.get('/poste/getAllExpsTechnique');
            setExpertisesT(response.data.expsTechnique);

        } catch (error) {
            console.error('Error fetching expertise:', error);
        }
    };

    const handleSearch = async (searchTerm) => {
        try {
            const response = await axios.get(`/poste/getCompetenceWithSearch?search=${searchTerm}`);
            console.log("resp", response.data.competences)
            setCompetences(response.data.competences);

        } catch (error) {
            console.error('Error fetching competences:', error);
        }
    };

    const handleSearchExM = async (searchTermExM) => {
        try {
            const response = await axios.get(`/poste/getExpsMetierWithSearch?search=${searchTermExM}`);
            setExpertisesM(response.data.expsMetier);

        } catch (error) {
            console.error('Error fetching :', error);
        }
    };

    const handleSearchExL = async (searchTermExL) => {
        try {
            const response = await axios.get(`/poste/getExpsLogicielleWithSearch?search=${searchTermExL}`);
            setExpertisesL(response.data.expsLogicielle);

        } catch (error) {
            console.error('Error fetching competences:', error);
        }
    };

    const handleSearchExT = async (searchTermExT) => {
        try {
            const response = await axios.get(`/poste/getExpsTechniqueWithSearch?search=${searchTermExT}`);
            console.log(response.data.expsTechnique)
            setExpertisesT(response.data.expsTechnique);

        } catch (error) {
            console.error('Error fetching competences:', error);
        }
    };

    const getPoste = async () => {
        try {
            const response = await axios.get(`/poste/getPosteById/${posteID}`);
            setPosteEdit(response.data.poste);
            setSelectedCompetences(response.data.poste?.competences.map(comp => comp._id) || []);
            setPosteName(response.data.poste?.posteName || '');
        } catch (error) {
            console.error('Error fetching poste:', error);
        }
    };
    useEffect(() => {
        fetchCompetences();
        fetchExpertiseL();
        fetchExpertiseM();
        fetchExpertiseT();
        getPoste();
    }, [posteID]);

    const handleSave = async () => {
        try {
            const updatedPoste = {
                posteName: posteName,
                competences: selectedCompetences,
                expertisesMetiers: selectedExM,
                expertisesTechniques: selectedExT,
                expertisesLogicielles: selectedExL,
            };

            const response = await axios.put(`/poste/updatePoste/${posteID}`, updatedPoste);

            if (response.data.success) {
                await getPoste();
                onClose(); // Fermer le modèle après la mise à jour réussie
            } else {
                console.error('Error updating poste:', response.data.error);
            }
        } catch (error) {
            console.error('Error updating poste:', error);
            setShowExistingPosteAlert(true)
        }
    };



    const handleCompetenceToggle = (competenceId) => {
        setSelectedCompetences(prevSelectedCompetences => {
            if (prevSelectedCompetences.includes(competenceId)) {
                return prevSelectedCompetences.filter(id => id !== competenceId);
            } else {
                return [...prevSelectedCompetences, competenceId];
            }
        });
    };

    const isCompetenceSelected = (competenceId) => selectedCompetences.includes(competenceId);


    const getCompetenceClassName = (competenceId) => {
        const wasSelected = posteEdit && posteEdit.competences.map(comp => comp._id).includes(competenceId);
        const isSelected = isCompetenceSelected(competenceId);

        if (wasSelected && isSelected) {
            return "bg-greenTW/30 border border-greenTW";
        } else if (isSelected) {
            return "bg-white border border-greenTW";
        } else if (wasSelected) {
            return "bg-white border border-dashed border-greenTW"; // Ajouter le style pour compétence désélectionnée précédemment
        } else {
            return "bg-white border border-gray-200";
        }
    };


    const handleExTToggle = (expTId) => {
        setSelectedExT(prevSelected => {
            if (prevSelected.includes(expTId)) {
                return prevSelected.filter(id => id !== expTId);
            } else {
                return [...prevSelected, expTId];
            }
        });
    };

    const isExTSelected = (expTId) => selectedExT.includes(expTId);


    const getExTClassName = (expTId) => {
        const wasSelected = posteEdit && posteEdit.expertisesTechniques.map(e => e._id).includes(expTId);
        const isSelected = isExTSelected(expTId);

        if (wasSelected && isSelected) {
            return "bg-greenTW/30 border border-greenTW";
        } else if (isSelected) {
            return "bg-white border border-greenTW";
        } else if (wasSelected) {
            return "bg-white border border-dashed border-greenTW"; // Ajouter le style pour compétence désélectionnée précédemment
        } else {
            return "bg-white border border-gray-200";
        }
    };


    const handleExLToggle = (expLId) => {
        setSelectedExL(prevSelected => {
            if (prevSelected.includes(expLId)) {
                return prevSelected.filter(id => id !== expLId);
            } else {
                return [...prevSelected, expLId];
            }
        });
    };
    const isExLSelected = (expLId) => selectedExL.includes(expLId);


    const getExLClassName = (expLId) => {
        const wasSelected = posteEdit && posteEdit.expertisesLogicielles.map(e => e._id).includes(expLId);
        const isSelected = isExLSelected(expLId);

        if (wasSelected && isSelected) {
            return "bg-greenTW/30 border border-greenTW";
        } else if (isSelected) {
            return "bg-white border border-greenTW";
        } else if (wasSelected) {
            return "bg-white border border-dashed border-greenTW"; // Ajouter le style pour compétence désélectionnée précédemment
        } else {
            return "bg-white border border-gray-200";
        }
    };



    const handleExMToggle = (expMId) => {
        setSelectedExM(prevSelected => {
            if (prevSelected.includes(expMId)) {
                return prevSelected.filter(id => id !== expMId);
            } else {
                return [...prevSelected, expMId];
            }
        });
    };

    const isExMSelected = (expMId) => selectedExM.includes(expMId);


    const getExMClassName = (expMId) => {
        const wasSelected = posteEdit && posteEdit.expertisesMetiers.map(e => e._id).includes(expMId);
        const isSelected = isExMSelected(expMId);

        if (wasSelected && isSelected) {
            return "bg-greenTW/30 border border-greenTW";
        } else if (isSelected) {
            return "bg-white border border-greenTW";
        } else if (wasSelected) {
            return "bg-white border border-dashed border-greenTW"; // Ajouter le style pour compétence désélectionnée précédemment
        } else {
            return "bg-white border border-gray-200";
        }
    };



    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Modifier le poste"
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
            <div className="modal-content px-4" style={{ overflowY: 'auto', overflowX: 'hidden' }}>
                <div className='flex flex-wrap justify-between items-center w-full pb-2'>
                    <div className='flex items-center space-x-1'>
                        <h2 className="modal-title font-semibold ml-2 text-sm text-gray-700 mt-1">Editer un poste</h2>
                        <Pencil size={15} className='text-gray-700' />
                    </div>
                    {/*<Check size={18} className="inline-block mr-2 cursor-pointer text-greenTW hover:opacity-40" onClick={handleSave} />*/}
                    <X size={18} className="inline-block cursor-pointer text-gray-700 hover:opacity-40" onClick={onClose} />

                </div>

                <hr className="modal-hr" />

                <div className="w-full form-group text-sm text-gray-700 py-2 mt-2">
                    <div className="flex justify-start items-center text-gray-700 space-x-4 mb-4 px-2">
                        <label htmlFor="posteName" className='text-greenTW font-semibold text-sm'>Nom du poste :</label>
                        <input
                            type="text"
                            id="posteName"
                            value={posteName}
                            onChange={(e) => { setPosteName(e.target.value); setShowExistingPosteAlert(false); }}
                            className="w-80 rounded-md mt-1 px-2 py-1 text-xs border border-gray-300 focus:outline-none focus:ring-greenTW focus:border-greenTW"
                        />
                        {showExistingPosteAlert && <div className="flex justify-start"><p className="text-xs text-red-500 mt-1">* Ce nom de poste existe déja ! </p> </div>}

                    </div>

                    {/*   
                    <div className="flex w-full flex-wrap justify-start items-start pt-2">
                        <div className='w-1/4 border-t border-l border-r font-semibold  border-greenTW text-sm text-greenTW rounded-t-lg text-center bg-white p-0.5'>Compétences</div>
                        <div className='w-1/4 border-t border-l border-r font-semibold  border-greenTW text-sm text-greenTW rounded-t-lg text-center bg-white p-0.5'>Expertises Logicielle</div>
                        <div className='w-1/4 border-t border-l border-r font-semibold  border-greenTW text-sm text-greenTW rounded-t-lg text-center bg-white p-0.5'>Expertises Technique</div>
                        <div className='w-1/4 border-t border-l border-r font-semibold  border-greenTW text-sm text-greenTW rounded-t-lg text-center bg-white p-0.5'>Expertises Métier</div>
                    </div>  */}

                    { /* Compétences */}
                    <div className="flex justify-start items-center text-gray-700 space-x-4 mb-2 px-2">
                        <label className='text-greenTW font-semibold text-sm'>Compétences :</label>
                    </div>
                    <div className="flex flex-wrap justify-start w-full items-start p-2 border border-gray-200 pt-1 mb-4">
                        <div className="flex flex-wrap justify-end w-full items-start p-2">
                            <input
                                type="search"
                                placeholder="Chercher une compétence"
                                className="block w-60 py-1 pr-5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    handleSearch(e.target.value);
                                }}
                            />
                        </div>

                        {competences?.map((competence, index) => (
                            <div key={index} className={`flex items-center cursor-pointer mx-2 my-1 px-3 py-1 text-xs font-semibold text-gray-700 rounded-md flex space-x-2 items-center ${getCompetenceClassName(competence._id)}`} onClick={() => handleCompetenceToggle(competence._id)}>
                                <span className="text-md font-normal mr-2">{competence.competenceName}</span>
                            </div>
                        ))}
                    </div>

                    { /* Expertise Logicielle */}
                    <div className="flex justify-start items-center text-gray-700 space-x-4 mb-2 px-2">
                        <label className='text-greenTW font-semibold text-sm'>Expertises Logicielles :</label>
                    </div>
                    <div className="flex flex-wrap justify-start w-full items-start p-2 border border-gray-200 pt-1  mb-4">
                        <div className="flex flex-wrap justify-end w-full items-start p-2">
                            <input
                                type="search"
                                placeholder="Chercher une expertise logicielle"
                                className="block w-60 py-1 pr-5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"
                                value={searchTermExL}
                                onChange={(e) => {
                                    setSearchTermExL(e.target.value);
                                    handleSearchExL(e.target.value);
                                }}
                            />
                        </div>

                        {expertisesL?.map((expertise, index) => (
                            <div key={index} className={`flex items-center cursor-pointer mx-2 my-1 px-3 py-1 text-xs font-semibold text-gray-700 rounded-md flex space-x-2 items-center ${getExLClassName(expertise._id)}`} onClick={() => handleExLToggle(expertise._id)}>
                                <span className="text-md font-normal mr-2">{expertise.expertiseName}</span>
                            </div>
                        ))}
                    </div>

                    { /* Expertise Technique */}
                    <div className="flex justify-start items-center text-gray-700 space-x-4 mb-2 px-2">
                        <label className='text-greenTW font-semibold text-sm'>Expertises Techniques :</label>
                    </div>
                    <div className="flex flex-wrap justify-start w-full items-start p-2 border border-gray-200 pt-1 mb-4">
                        <div className="flex flex-wrap justify-end w-full items-start p-2">
                            <input
                                type="search"
                                placeholder="Chercher une expertise technique"
                                className="block w-60 py-1 pr-5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"
                                value={searchTermExT}
                                onChange={(e) => {
                                    setSearchTermExT(e.target.value);
                                    handleSearchExT(e.target.value);
                                }}
                            />
                        </div>

                        {expertisesT?.map((expertise, index) => (
                            <div key={index} className={`flex items-center cursor-pointer mx-2 my-1 px-3 py-1 text-xs font-semibold text-gray-700 rounded-md flex space-x-2 items-center ${getExTClassName(expertise._id)}`} onClick={() => handleExTToggle(expertise._id)}>
                                <span className="text-md font-normal mr-2">{expertise.expertiseName}</span>
                            </div>
                        ))}
                    </div>

                    { /* Expertise Métier */}
                    <div className="flex justify-start items-center text-gray-700 space-x-4 mb-2 px-2">
                        <label className='text-greenTW font-semibold text-sm'>Expertises Métiers :</label>
                    </div>
                    <div className="flex flex-wrap justify-start w-full items-start p-2 border border-gray-200 pt-1 mb-4">
                        <div className="flex flex-wrap justify-end w-full items-start p-2">
                            <input
                                type="search"
                                placeholder="Chercher une expertise métier"
                                className="block w-60 py-1 pr-5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"
                                value={searchTermExM}
                                onChange={(e) => {
                                    setSearchTermExM(e.target.value);
                                    handleSearchExM(e.target.value);
                                }}
                            />
                        </div>

                        {expertisesM?.map((expertise, index) => (
                            <div key={index} className={`flex items-center cursor-pointer mx-2 my-1 px-3 py-1 text-xs font-semibold text-gray-700 rounded-md flex space-x-2 items-center ${getExMClassName(expertise._id)}`} onClick={() => handleExMToggle(expertise._id)}>
                                <span className="text-md font-normal mr-2">{expertise.expertiseName}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <hr></hr>
                <div className="flex mt-4 mb-3 justify-center ">
                    <button className="bg-gray-200 text-xs text-gray-700 px-4 py-1 rounded mr-2" onClick={onClose}>Annuler</button>
                    <button className="bg-greenTW text-xs text-white px-4 py-1 rounded" onClick={handleSave} >Enregistrer</button>
                </div>
            </div>
        </Modal>
    );
};

export default Modal_EditParametrePoste;
