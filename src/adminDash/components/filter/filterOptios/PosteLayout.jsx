/** 
 * @author Raed Bouafif
 * Poste component - Layout
 */

/*IMPORTS*/
import { useState, useRef, useLayoutEffect } from 'react'
import Select from 'react-select'
import Loader from '../../../shared/Loader'
import axios from "../../../../httpCommon";


/*ENDIMPORTS*/

const PosteLayout = ({postes, postesState, expertisesTechnique, expertisesLogicielle, expertisesMetier, competences}) =>{
    const [ selectedPoste, setSelectedPoste ] = useState(null) 
    const [ suspendedPoste, setSuspendedPoste ] = useState(null) 
    const [ displayConfirmationSwitch, setDisplayConfirmatonSwitch ] = useState(false)
    const [ isCreatingNewPoste, setIsCreatingNewPoste] = useState(false)
    const [ actionLoader, setActionLoader] = useState(false)
    const [ displayConfirmationCreation, setDisplayConfirmationCreation] = useState(true)
    const [ viusalizedExpertisesTechnique, setViusalizedExpertisesTechnique ] = useState([...expertisesTechnique])
    const [ viusalizedExpertisesMetier, setViusalizedExpertisesMetier ] = useState([...expertisesMetier])
    const [ viusalizedExpertisesLogicielle, setViusalizedExpertisesLogicielle ] = useState([...expertisesLogicielle])
    const [ viusalizedCompetences, setViusalizedCompetences ] = useState([...competences])
    const newPosteRef = useRef()
    useLayoutEffect( () => {
        if(postes.length > 0){
            setSelectedPoste({...postes[0], chanaged: false})
        }
        //eslint-disable-next-line
    }, [])
    

    // Formating poste to format : { value: _id, label: posteName} to use it in searchDropdown
    const formatToDropDown = (onePoste) => {
        return {value: onePoste?._id, label: onePoste?.posteName}
    }

    //Cheking if the element is Selected
    const checkElementSelected = (element, type) => {
        if(type === "technique"){
            const foundedExpTech = selectedPoste?.expertisesTechniques?.find( (expTech) => expTech._id === element._id)
            return (foundedExpTech) ? true : false
        }
        else if (type === "metier"){
            const foundedExpMet = selectedPoste?.expertisesMetiers?.find( (expMet) => expMet._id === element._id)
            return (foundedExpMet) ? true : false
        }
        else if (type === "logicielle"){
            const foundedExpLog = selectedPoste?.expertisesLogicielles?.find( (expLog) => expLog._id === element._id)
            return (foundedExpLog) ? true : false
        }
        else{
            const foundedComp = selectedPoste?.competences?.find( (comp) => comp._id === element._id)
            return (foundedComp) ? true : false
        }
    }


    //handle change Selection element from poste
    const handleChangeSelectedElement = (element, type) => {
        if(type === "technique"){
            const foundedExpsTechs = selectedPoste?.expertisesTechniques?.filter( (expTech) => expTech._id !== element._id)
            if(foundedExpsTechs?.length !== selectedPoste?.expertisesTechniques?.length){
                setSelectedPoste({...selectedPoste, expertisesTechniques: foundedExpsTechs, changed: true})
            }else{
                setSelectedPoste({...selectedPoste, expertisesTechniques: [...foundedExpsTechs, element], changed: true})
            }
        }
        else if (type === "metier"){
            const foundedExpsMetiers = selectedPoste?.expertisesMetiers?.filter( (expMet) => expMet._id !== element._id)
            if(foundedExpsMetiers?.length !== selectedPoste?.expertisesMetiers?.length){
                setSelectedPoste({...selectedPoste, expertisesMetiers: foundedExpsMetiers, changed: true})
            }else{
                setSelectedPoste({...selectedPoste, expertisesMetiers: [...foundedExpsMetiers, element], changed: true})
            }
        }
        else if (type === "logicielle"){
            const foundedExpsLogicielles = selectedPoste?.expertisesLogicielles?.filter( (expLog) => expLog._id !== element._id)
            if(foundedExpsLogicielles?.length !== selectedPoste?.expertisesLogicielles?.length){
                setSelectedPoste({...selectedPoste, expertisesLogicielles: foundedExpsLogicielles, changed: true})
            }else{
                setSelectedPoste({...selectedPoste, expertisesLogicielles: [...foundedExpsLogicielles, element], changed: true})
            }
        }
        else{
            const foundedCompetences = selectedPoste?.competences?.filter( (comp) => comp._id !== element._id)
            if(foundedCompetences?.length !== selectedPoste?.competences?.length){
                setSelectedPoste({...selectedPoste, competences: foundedCompetences, changed: true})
            }else{
                setSelectedPoste({...selectedPoste, competences: [...foundedCompetences, element], changed: true})
            }
        }
    }

    //Handling the poste selection
    const handleChangePoste = (element) => {
        if(element){
            const poste = postes.find( (currentPoste) => currentPoste._id === element.value )
            if(selectedPoste?.changed){
                setDisplayConfirmatonSwitch(true)
                setSuspendedPoste(poste)
            }else{
                setSelectedPoste({...poste, chanaged: false})
            }
        }else{
            setSelectedPoste(null)
        }
    }

    //handle confirmation switch
    const handleConfirmationSwitch = (confirmation) => {
        if(confirmation === "yes"){
            setSelectedPoste({...suspendedPoste, changed: false})
        }
        setDisplayConfirmatonSwitch(false)
        setSuspendedPoste(null)
    }

    //triggers when clicking to create a new poste
    const handleCreatingNewPoste = () => {
        setIsCreatingNewPoste(true)
        if(selectedPoste){
            setSuspendedPoste({...selectedPoste})
        }
    }

    //confirming the creation of the new poste
    const handleCreateNewPoste = () => {
        const posteName = newPosteRef.current.value
        if(posteName){
            setSelectedPoste({ posteName: posteName, competences: [], expertisesLogicielles: [], expertisesMetiers: [], expertisesTechniques: [], changed: false })   
            setSuspendedPoste(null) 
            setIsCreatingNewPoste(false)
        }
    }

    //cancel the creation of the new post
    const handleCancelNewPoste = () => {
        if(suspendedPoste){
            setSelectedPoste({...suspendedPoste})
            setSuspendedPoste(null)
        }
        setIsCreatingNewPoste(false)
    }

    //Delete poste
    const handleDeletePoste = async () => {
        if(selectedPoste._id){
            setActionLoader(true)
            try{
                const response = await axios({
                    method: "delete",
                    url :`/poste/deletePoste/${selectedPoste._id}`,
                    headers: { "Content-Type": "application/json"}
                })
                if(response.status === 200){
                    const newPostes = postes?.filter( (element) => element._id !== selectedPoste._id)
                    if(newPostes?.length !== postes?.length){
                        postesState(newPostes)
                    }
                }
                setActionLoader(false)
                setSelectedPoste(null)
            }catch(err){
                setActionLoader(false)
                if(err.response.status === 404){
                    alert(`Poste with id ${selectedPoste._id} not found!`)
                }else if (err.response.status === 400){
                    alert("BAD_REQUEST")
                }else{
                    alert("Internal server error")
                }
            }
        }else{
            setSelectedPoste(null)
        }
    }


    //handle saving the changes
    const handleSavingChanges = async () =>{
        try{
            setActionLoader(true)
            const response = await axios({
                method: "post",
                url :'/poste/createPoste',
                data: selectedPoste,
                headers: { "Content-Type": "application/json"}
            })
            if(response.status === 200){
                setActionLoader(false)
                const filteredPostes = postes.filter( (element) => element._id !== response?.data?.poste?._id)
                postesState([...filteredPostes, response?.data?.poste])
                setSelectedPoste({...response.data.poste})
            }
        }catch(err){
            setActionLoader(false)
            if(err.response.status === 404){
                alert(`Poste with id ${selectedPoste._id} not found!`)
            }else if (err.response.status === 409){
                alert("poste déja existe avec le même nom")
            }else{
                alert("Internal server error")
            }
        }
    }

    // listener event if the name provided of the new post is valid or not
    const checkDisplayingValidation = () => {
        const listNames = postes.map( (element) => element.posteName )
        if(listNames.includes(newPosteRef.current.value)){
            setDisplayConfirmationCreation(false)
        }else{
            setDisplayConfirmationCreation(true) 
        }
    }

    // handle filtering -competence -expertiseTechnique -expertiseMetier -expertiseLogicielle
    const handleFilterElement = (e, element, type) => {
        const value = e.target.value
        if (type === "expertiseTechnique"){
            const filteredElement = element.filter( (element) => element.expertiseName.toLowerCase().includes(value.toLowerCase()))
            setViusalizedExpertisesTechnique([...filteredElement])
        }else if (type === "expertiseMetier"){
            const filteredElement = element.filter( (element) => element.expertiseName.toLowerCase().includes(value.toLowerCase()))
            setViusalizedExpertisesMetier([...filteredElement])
        }else if (type === "expertiseLogicielle"){
            const filteredElement = element.filter( (element) => element.expertiseName.toLowerCase().includes(value.toLowerCase()))
            setViusalizedExpertisesLogicielle([...filteredElement])
        }else if (type === "competence"){
            const filteredElement = element.filter( (element) => element.competenceName.toLowerCase().includes(value.toLowerCase()))
            setViusalizedCompetences([...filteredElement])
        }else{
        }
    }


    return(
        <div className="posteContainer h-full pb-5">
            <div className="topSection">
                <div className='flex flex-row sm:gap-x-10 md:gap-x-40 items-start h-fit'>
                    <div className='flex items-center gap-3'>
                        {(!isCreatingNewPoste) ? 
                        <div className='flex gap-2'>
                        <Select 
                            name="postes"
                            options={postes.map( (element) => formatToDropDown(element))}
                            placeholder="Postes"
                            className='w-[25vh]'
                            value={formatToDropDown(selectedPoste)}
                            onChange={ (element) => {handleChangePoste(element)}}
                        /> 
                        <svg onClick={handleCreatingNewPoste} className='hover:fill-greenTW hover:scale-125 duration-200' xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="35" height="35" viewBox="0 0 60 60" id="add">
                            <path d="M27.5,2.5c-13.78,0-25,11.21-25,25s11.21,25,25,25c13.78,0,25-11.21,25-25S41.28,2.5,27.5,2.5z M27.5,50.5   c-12.68,0-23-10.32-23-23s10.32-23,23-23c12.68,0,23,10.32,23,23S40.18,50.5,27.5,50.5z"/>
                            <path d="M36.38,26.5H28.5v-7.88c0-0.55-0.45-1-1-1s-1,0.45-1,1v7.88h-7.88c-0.55,0-1,0.45-1,1s0.45,1,1,1h7.88v7.88   c0,0.55,0.45,1,1,1s1-0.45,1-1V28.5h7.88c0.55,0,1-0.45,1-1S36.93,26.5,36.38,26.5z"/>
                        </svg>
                        </div>
                        : 
                        <div className='flex flex-row justify-center items-center h-full w-full gap-1'>
                            <input autoFocus type='text' onInput={checkDisplayingValidation} ref={newPosteRef} placeholder='New poste...' className=' outline-none text-lg font-semibold text-gray-700 bg-greenTW/20 border-2 border-greenTW p-1 rounded-md shadow-lg shadow-greenTW/40' />
                            <div className='flex flex-col gap-1'>
                                {(displayConfirmationCreation) && <img alt="" src='/verified.png' className='w-5 hover:scale-125 duration-200' onClick={handleCreateNewPoste}/>}
                                <img alt="" src='/cancel.png' className='w-5 hover:scale-125 duration-200' onClick={handleCancelNewPoste}/>
                            </div>
                        </div>}
                    </div>
                    { displayConfirmationSwitch && 
                        <div className='flex flex-col justify-center items-center text-center'>
                            <span className='text-red-600 text-xs'>This switch will delete the applied changes!</span>
                            <div className='flex gap-3'>
                                <img alt="" src='/verified.png' className='w-5' onClick={() => handleConfirmationSwitch("yes")}/>
                                <img alt="" src='/cancel.png' className='w-5' onClick={() => handleConfirmationSwitch("no")} />
                            </div>
                        </div>
                    }
                </div>
                {selectedPoste &&
                    <div className='flex flex-row justify-center items-center w-full gap-1'>
                        <span className='text-lg font-semibold text-gray-700 bg-greenTW/50 p-1 rounded-md shadow-lg shadow-greenTW/30'>{selectedPoste.posteName}</span>
                        <div className='flex'>
                            <svg onClick={handleDeletePoste} className='hover:fill-red-500 hover:scale-125 duration-200' xmlns="http://www.w3.org/2000/svg" x="0px" y="100px" width="35" height="35" viewBox="0 0 60 50">
                                <path d="M 20.5 4 A 1.50015 1.50015 0 0 0 19.066406 6 L 14.640625 6 C 12.803372 6 11.082924 6.9194511 10.064453 8.4492188 L 7.6972656 12 L 7.5 12 A 1.50015 1.50015 0 1 0 7.5 15 L 8.2636719 15 A 1.50015 1.50015 0 0 0 8.6523438 15.007812 L 11.125 38.085938 C 11.423352 40.868277 13.795836 43 16.59375 43 L 31.404297 43 C 34.202211 43 36.574695 40.868277 36.873047 38.085938 L 39.347656 15.007812 A 1.50015 1.50015 0 0 0 39.728516 15 L 40.5 15 A 1.50015 1.50015 0 1 0 40.5 12 L 40.302734 12 L 37.935547 8.4492188 C 36.916254 6.9202798 35.196001 6 33.359375 6 L 28.933594 6 A 1.50015 1.50015 0 0 0 27.5 4 L 20.5 4 z M 14.640625 9 L 33.359375 9 C 34.196749 9 34.974746 9.4162203 35.439453 10.113281 L 36.697266 12 L 11.302734 12 L 12.560547 10.113281 A 1.50015 1.50015 0 0 0 12.5625 10.111328 C 13.025982 9.4151428 13.801878 9 14.640625 9 z M 11.669922 15 L 36.330078 15 L 33.890625 37.765625 C 33.752977 39.049286 32.694383 40 31.404297 40 L 16.59375 40 C 15.303664 40 14.247023 39.049286 14.109375 37.765625 L 11.669922 15 z"></path>
                            </svg>
                        </div>
                    </div>
                }
            </div>
            { (selectedPoste) ? 
            <div className="p-3 overflow-y-auto h-[83%] flex flex-col gap-4 relative">
                {(isCreatingNewPoste) && <div className='bg-white/20 backdrop-blur-[1px] inset-0 absolute z-50'></div>}
                { (expertisesTechnique.length > 0) && <div className='flex flex-col justify-center items-center'>
                    <div className='flex w-full justify-between items-center '>
                        <h3 className='text-lg font-bold'>Expertises Technique</h3>
                        <input type="search" onChange={(e) => handleFilterElement(e, expertisesTechnique, "expertiseTechnique")} placeholder="Filtrer ..." class="block py-1.5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"/>
                    </div>
                    <div className='content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full p-2 flex items-center flex-wrap gap-2'>
                        {(viusalizedExpertisesTechnique.map( (expTech, index) => {
                            return (
                                <button onClick={() => {handleChangeSelectedElement(expTech, "technique")}} key={index} className={`px-2 py-0.5 w-fit bg-neutral-600 ${checkElementSelected(expTech, "technique") ? "" : "opacity-40"} text-xs font-semibold text-white shadow-lg rounded-md`}>
                                    {expTech.expertiseName}
                                </button>
                            )
                        }))}
                    </div>
                </div>}
                { (expertisesLogicielle.length > 0) && <div className='flex flex-col justify-center items-center'>
                    <div className='flex w-full justify-between items-center '>
                        <h3 className='text-lg font-bold'>Expertises Logicielle</h3>
                        <input type="search" onChange={(e) => handleFilterElement(e, expertisesLogicielle, "expertiseLogicielle")} placeholder="Filtrer ..." class="block py-1.5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"/>
                    </div>
                    <div className='content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full p-2 flex items-center flex-wrap gap-2'>
                        {(viusalizedExpertisesLogicielle.map( (expLog,index) => {
                            return (
                                <button onClick={ () => {handleChangeSelectedElement(expLog, "logicielle")}} key={index} className={`px-2 py-0.5 w-fit bg-neutral-600 ${checkElementSelected(expLog, "logicielle") ? "" : "opacity-30"} text-xs font-semibold text-white shadow-lg rounded-md`}>
                                    {expLog.expertiseName}
                                </button>
                            )
                        }))}
                    </div>   
                </div>}
                { (expertisesMetier.length > 0) && <div className='flex flex-col justify-center items-center'>
                    <div className='flex w-full justify-between items-center '>
                        <h3 className='text-lg font-bold'>Expertises Metiers</h3>
                        <input type="search" onChange={(e) => handleFilterElement(e, expertisesMetier, "expertiseMetier")} placeholder="Filtrer ..." class="block py-1.5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"/>
                    </div>
                    <div className='content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full p-2 flex items-center flex-wrap gap-2'>
                        {(viusalizedExpertisesMetier.map( (expMet,index) => {
                            return (
                                <button onClick={ () => {handleChangeSelectedElement(expMet, "metier")}} key={index} className={`px-2 py-0.5 w-fit bg-neutral-600 ${checkElementSelected(expMet, "metier") ? "" : "opacity-30"} text-xs font-semibold text-white shadow-lg rounded-md`}>
                                    {expMet.expertiseName}
                                </button>
                            )
                        }))}
                    </div>
                </div>}
                { (competences.length > 0) && <div className='flex flex-col justify-center items-center'>
                    <div className='flex w-full justify-between items-center '>
                        <h3 className='text-lg font-bold'>Competences</h3>
                        <input type="search" onChange={(e) => handleFilterElement(e, competences, "competence")} placeholder="Filtrer ..." class="block py-1.5 pl-5 text-xs font-normal text-gray-700 bg-white border border-gray-300 rounded-lg placeholder-gray-500 focus:border-greenTW focus:ring-greenTW focus:outline-none focus:ring focus:ring-opacity-10"/>
                    </div>
                    <div className='content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full p-2 flex items-center flex-wrap gap-2'>
                        {(viusalizedCompetences.map( (comp,index) => {
                            return (
                                <button onClick={ () => {handleChangeSelectedElement(comp, "")}} key={index} className={`px-2 py-0.5 w-fit bg-neutral-600 ${checkElementSelected(comp, "") ? "" : "opacity-30"} text-xs font-semibold text-white shadow-lg rounded-md`}>
                                    {comp.competenceName}
                                </button>
                            )
                        }))}
                    </div>
                </div>}
            </div> 
            : 
            (!suspendedPoste && !isCreatingNewPoste) ? <div className='flex flex-col justify-center items-center mt-[10%]'>
                <img alt="" src='/select_filter_illustration.png' className='w-[40vh]' />
                <span className='font-semibold text-lg text-greenTW/75'>Please select a Poste.</span>
            </div> : ''
            }
            {(selectedPoste?.changed) && <div className='bg-greenTW/50 rounded-lg p-1 cursor-pointer hover:opacity-70 duration-200' onClick={handleSavingChanges}>Save Changes</div>}
            {actionLoader && <div className='absolute -bottom-10 -right-10 scale-50'><Loader/></div>}
        </div>
    )
}

export default PosteLayout