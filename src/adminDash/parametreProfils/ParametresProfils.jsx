import React, { useState } from 'react';
import ParametreGrade from './parametreGrade'; // Assurez-vous que le nom du composant est correctement importé
import ParametreMetier from './parametreMetier'; // Assurez-vous que le nom du composant est correctement importé
import ParametreCompetence from './parametreCompetence';
import ParametreExpertiseMetier from './parametreExpertiseMetier';
import ParametreExpertiseLogicielle from './parametreExpertiseLogicielle';
import ParametreExpertiseTechnique from './parametreExpertiseTechnique';
import ParametrePoste from './parametrePoste';
import { ChevronsUpDown, ChevronsDownUp } from "lucide-react";
import ParametreProfilFilters from './ParametreProfilFilters';

const ParametreProfils = () => {

    const [openGrade, setOpenGrade] = useState(false)
    const [openMetier, setOpenMetier] = useState(false)
    const [openPoste, setOpenPoste] = useState(false)
    const [openCompetence, setOpenCompetence] = useState(false)
    const [openExpM, setOpenExpM] = useState(false)
    const [openExpL, setOpenExpL] = useState(false)
    const [openExpT, setOpenExpT] = useState(false)
    const initialValue = {
        nom_parametre: "Tous les paramètres",
        grade: "",
        metier: "",
        poste: "",
        competence: "",
        expertise_metier: "",
        expertise_technique: "",
        expertise_logicielle: ""
    }
    const [filter, setFilter] = useState(initialValue)
    return (
        <>
            <ParametreProfilFilters initialValue={initialValue} filter={filter} setFilter={setFilter} />
            <div className="w-full bg-white gap-y-5 flex flex-col items-center flex-1 h-full p-7 rounded-xl border border-neutral-300">
                <h3 className='text-md text-[#303633] w-full text-left font-medium'>Liste des paramètres</h3>
                {/* La Carte Grade - */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "grade") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openGrade ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div role='button' onClick={() => setOpenGrade(!openGrade)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openGrade ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Grades</h2>
                        </div>
                        <ParametreGrade searchKeyword={filter.grade} isOpen={openGrade} />
                    </button>
                </div>}
                {/* La Carte Metier - */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "metier") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openMetier ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg  cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div onClick={() => setOpenMetier(!openMetier)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openMetier ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Métiers</h2>
                        </div>
                        <ParametreMetier searchKeyword={filter.metier} isOpen={openMetier} />
                    </button>
                </div>}
                {/* La Carte Poste - */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "poste") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openPoste ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div role='button' onClick={() => setOpenPoste(!openPoste)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openPoste ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Postes</h2>
                        </div>
                        <ParametrePoste searchKeyword={filter.poste} isOpen={openPoste} />
                    </button>
                </div>}
                {/* La Carte Competences - */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "competence") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openCompetence ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div onClick={() => setOpenCompetence(!openCompetence)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openCompetence ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Compétences</h2>
                        </div>
                        <ParametreCompetence searchKeyword={filter.competence} isOpen={openCompetence} />
                    </button>
                </div>}
                {/* La Carte Expertise Métier */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "expertise_metier") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openExpM ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm border-solid border px-5 rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div role='button' onClick={() => setOpenExpM(!openExpM)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openExpM ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Expertises Métiers</h2>
                        </div>
                        <ParametreExpertiseMetier searchKeyword={filter.expertise_metier} isOpen={openExpM} />
                    </button>
                </div>}

                {/* La Carte Expertise Technique */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "expertise_technique") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openExpT ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div role='button' onClick={() => setOpenExpT(!openExpT)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openExpT ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Expertises Techniques</h2>
                        </div>
                        <ParametreExpertiseTechnique searchKeyword={filter.expertise_technique} isOpen={openExpT} />
                    </button>
                </div>}
                {/* La Carte Expertise Logicielle */}
                {(filter.nom_parametre === "Tous les paramètres" || filter.nom_parametre === "expertise_logicielle") && <div className="flex w-full flex-col">
                    <button style={{ backgroundColor: openExpL ? "rgb(239,241,233,0.5)" : "white" }} className={`shadow-sm px-5 border-solid border rounded-lg cursor-default border-greenTW justify-center flex flex-col py-[1.4rem] items-center hover:border-greenTW `}>
                        <div role='button' onClick={() => setOpenExpL(!openExpL)} className="flex items-center w-full gap-x-3 cursor-pointer">
                            {!openExpL ? <ChevronsUpDown size={22} className="text-gray-700 relative top-px" /> : <ChevronsDownUp size={22} className="text-gray-700 relative top-px" />}
                            <h2 className="text-sm text-gray-700 font-bold">Expertises Logicielles</h2>
                        </div>
                        <ParametreExpertiseLogicielle searchKeyword={filter.expertise_logicielle} isOpen={openExpL} />
                    </button>
                </div>}
            </div>
        </>
    );

}

export default ParametreProfils;
