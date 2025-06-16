/** 
 * @author Raed Bouafif
 * Expertise component - Layout
 */

/*IMPORTS*/
import { useState, useEffect, useRef } from 'react'
import Loader from '../../../shared/Loader'
/*ENDINPORTS*/

const ExpertiseLayout = ({expertisesTechnique, expsTechniqueState, expertisesLogicielle, expsLogicielleState, expertisesMetiers, expsMetierState}) =>{
    //states
    const [ selectedOption, setSelectedOption ] = useState("Logicielle")
    const [ action, setAction ] = useState(null)
    const [ selectedExpertise, setSelectedExpertise ] = useState(null)
    const [ displayConfirmationUpdate, setDisplayConfirmationUpdate] = useState(false)
    const [ displayConfirmationAdd, setDisplayConfirmationAdd] = useState(false)
    const [ selectedExpertiseToDelete, setSelectedExpertiseToDelete] = useState(null)
    const [ actionLoader, setActionLoader ] = useState(false)

    const updateExpertiseRef = useRef(null)
    const newExpertiseRef = useRef(null)

    // 'Clean up purpose' -> effect to reset action and selected Expertises when the option is changed 'Technique'/'logicielle'/'metier'
    useEffect( () => {
        setAction(null)
        setSelectedExpertise(null)
        setSelectedExpertiseToDelete(null)
    }, [selectedOption])

    //handle changing the action
    const handleChangeAction = (type) => {
        if( type !== action){
            setSelectedExpertise(null)
            setSelectedExpertiseToDelete(null)
            if(type==="add") setAction("add")
            else if(type==="update") setAction("update")
            else setAction("delete")
        }
    }

    /** SECTION FOR UPDATING EXPERTISE **/

        // triggers when onInput Event on changing the name of the expertise
        const handleChangingExpertise = () => {
            if((updateExpertiseRef.current.value !== "") && (updateExpertiseRef.current.value !== selectedExpertise.expertise.expertiseName)){
                setDisplayConfirmationUpdate(true)
            }else{
                setDisplayConfirmationUpdate(false) 
            }
        }

        // handle cancel the update action
        const handleCancelUpdating = () => {
            updateExpertiseRef.current = null
            setSelectedExpertise(null)
        }

        //handle confirming the update
        const handleConfirmUpdating = async () => {
            try{
                setActionLoader(true)
                const response = await axios({
                    method: "put",
                    url : `/api/poste/updateExpertise/${selectedExpertise?.expertise?._id}/${(selectedOption === "Technique") ? "technique" : (selectedOption === "Logicielle") ? "logicielle" : "metier"}`,
                    data: {expertiseName: updateExpertiseRef?.current?.value},
                    headers: { "Content-Type": "application/json"}
                })
                if(response.status === 200){
                    if(selectedOption === "Logicielle"){
                        const newExpertisesLogicielle = expertisesLogicielle.filter( (element) => element._id !== selectedExpertise?.expertise?._id)
                        expsLogicielleState([...newExpertisesLogicielle, response?.data?.expertise])
                    }else if(selectedOption === "Technique"){
                        const newExpertisesTechnique = expertisesTechnique.filter( (element) => element._id !== selectedExpertise?.expertise?._id)
                        expsTechniqueState([...newExpertisesTechnique, response?.data?.expertise])
                    }else{
                        const newExpertisesMetier = expertisesMetiers.filter( (element) => element._id !== selectedExpertise?.expertise?._id)
                        expsMetierState([...newExpertisesMetier, response?.data?.expertise])
                    }
                    setActionLoader(false)
                    setSelectedExpertise(null) 
                    setDisplayConfirmationUpdate(false)
                }else if (response.status === 404){
                    alert(`Expertise with ${selectedExpertise?.expertise?._id} not found`)
                    setActionLoader(false)
                }
            }catch(err){
                setActionLoader(false)
                if(err.response.status === 404){
                    alert(`expertise avec l'id ${selectedExpertise?.expertise?._id} n'est pas trouvée`)
                }else if(err.response.status === 409){
                    alert("Le nom de la expertise donnée déja existe dans la base de données.")
                }else{
                    alert("Internal Server error")
                }
            }
        }
    /** END SECTION OF UPDATING EXPERTISE **/

    /** START SECTION FOR CREATING NEW EXPERTISE **/
    // handle Creating new Expertise onInput 
        const handleCreatingNewExpertise = () => {
            if(newExpertiseRef.current.value !== ""){
                setDisplayConfirmationAdd(true)
            }else{
                setDisplayConfirmationAdd(false)
            }
        }

        //handle Cancel Creating new Expertise
        const handleCancelAdd = () => {
            newExpertiseRef.current = null
            setAction(null)
        }

        //handle Confirm Creating a new Expertise
        const handleConfirmAdd = async () => {
            try{
                setActionLoader(true)
                const response = await axios({
                    method: "post",
                    url :'/poste/createExpertise',
                    data: {expertiseName: newExpertiseRef.current.value, expertiseType: (selectedOption === "Technique") ? "technique" : (selectedOption === "Logicielle") ? "logicielle" : "metier"},
                    headers: { "Content-Type": "application/json"}
                })
                if(response.status === 201){
                    setActionLoader(false)
                    if(selectedOption === "Technique"){
                        expsTechniqueState([...expertisesTechnique, response?.data?.expertise])
                    }else if (selectedOption === "Logicielle"){
                        expsLogicielleState([...expertisesLogicielle, response?.data?.expertise])
                    }else{
                        expsMetierState([...expertisesMetiers, response?.data?.expertise])
                    }
                    setDisplayConfirmationAdd(false)
                    setAction(null)
                }
            }catch(err){
                setActionLoader(false)
                if(err.response.status === 400){
                    alert("BAD_REQUEST")
                }else if (err.response.status === 409){
                    alert("expertise déja existe avec le même nom")
                }else{
                    alert("Internal server error")
                }
            } 
        }
    /** END SECTION OF CREATING NEW EXPERTISE **/

    /** START SECTION OF DELETING AN EXPERTISE **/
        useEffect( () => {
            const deleteExpertise = async() => {
                setActionLoader(true)
                try{
                    const response = await axios({
                        method: "delete",
                        url :`/poste/deleteExpertise/${selectedExpertiseToDelete?.expertise?._id}/${(selectedOption === "Technique") ? "technique" : (selectedOption === "Logicielle") ? "logicielle" : "metier"}`,
                        headers: { "Content-Type": "application/json"}
                    })
                    if(response.status === 200){
                        if(selectedOption === "Technique"){
                            const newExpertises = expertisesTechnique.filter( (element) => element._id !== selectedExpertiseToDelete.expertise._id)
                            expsTechniqueState(newExpertises)
                        }
                        else if (selectedOption === "Logicielle"){
                            const newExpertises = expertisesLogicielle.filter( (element) => element._id !== selectedExpertiseToDelete.expertise._id)
                            expsLogicielleState(newExpertises)
                        }
                        else{
                            const newExpertises = expertisesMetiers.filter( (element) => element._id !== selectedExpertiseToDelete.expertise._id)
                            expsMetierState(newExpertises)
                        }
                        setActionLoader(false)
                        setSelectedExpertiseToDelete(null)
                        setActionLoader(false)
                    }
                }catch(err){
                    setActionLoader(false)
                    if(err.response.status === 400){
                        alert("BAD_REQUEST")
                    }else if (err.response.status === 404){
                        alert(`Expertise with ${selectedExpertiseToDelete?.expertise?._id} not found`)
                    }else{
                        alert("Internal server error")
                    }
                }
            }
            if(selectedExpertiseToDelete){
                deleteExpertise()
            }
            //eslint-disable-next-line
        }, [selectedExpertiseToDelete])

    /** END SECTION OF DELETING EXPERTISE **/

    return(
        <div className="h-full w-full flex flex-col gap-2">
            <div className="header flex justify-center items-center p-2 gap-12">
                <div onClick={() => { setSelectedOption("Logicielle")}} className={`bg-greenTW/50 p-1 rounded-md shadow-md shadow-greenTW/60 cursor-pointer ${ (selectedOption === "Logicielle" ) ? "scale-150" : "hover:scale-150 duration-200"}`}><span>ELogicielle</span></div>
                <div onClick={() => { setSelectedOption("Technique")}} className={`bg-greenTW/50 p-1 rounded-md shadow-md shadow-greenTW/60 cursor-pointer ${ (selectedOption === "Technique" ) ? "scale-150" : "hover:scale-150 duration-200"}`}><span>Technique</span></div>
                <div onClick={() => { setSelectedOption("Metier")}} className={`bg-greenTW/50 p-1 rounded-md shadow-md shadow-greenTW/60 cursor-pointer ${ (selectedOption === "Metier" ) ? "scale-150" : "hover:scale-150 duration-200"}`}><span>Métier</span></div>
            </div>
            <div className="actions mt-2 flex justify-center gap-2">
                <svg onClick={() => {handleChangeAction("add")}} className={` duration-200 cursor-pointer ${(action === "add") ? "scale-125 fill-greenTW" : "hover:fill-greenTW hover:scale-125" }`} xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 60 60" id="add">
                    <path d="M27.5,2.5c-13.78,0-25,11.21-25,25s11.21,25,25,25c13.78,0,25-11.21,25-25S41.28,2.5,27.5,2.5z M27.5,50.5   c-12.68,0-23-10.32-23-23s10.32-23,23-23c12.68,0,23,10.32,23,23S40.18,50.5,27.5,50.5z"/>
                    <path d="M36.38,26.5H28.5v-7.88c0-0.55-0.45-1-1-1s-1,0.45-1,1v7.88h-7.88c-0.55,0-1,0.45-1,1s0.45,1,1,1h7.88v7.88   c0,0.55,0.45,1,1,1s1-0.45,1-1V28.5h7.88c0.55,0,1-0.45,1-1S36.93,26.5,36.38,26.5z"/>
                </svg>
                <svg onClick={() => {handleChangeAction("update")}} className={`duration-200 cursor-pointer ${(action === "update") ? "fill-blue-500 scale-125" : "hover:fill-blue-500 hover:scale-125"}`} xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="25" height="25" viewBox="0 0 50 50"> 
                    <path d="M 43.125 2 C 41.878906 2 40.636719 2.488281 39.6875 3.4375 L 38.875 4.25 L 45.75 11.125 C 45.746094 11.128906 46.5625 10.3125 46.5625 10.3125 C 48.464844 8.410156 48.460938 5.335938 46.5625 3.4375 C 45.609375 2.488281 44.371094 2 43.125 2 Z M 37.34375 6.03125 C 37.117188 6.0625 36.90625 6.175781 36.75 6.34375 L 4.3125 38.8125 C 4.183594 38.929688 4.085938 39.082031 4.03125 39.25 L 2.03125 46.75 C 1.941406 47.09375 2.042969 47.457031 2.292969 47.707031 C 2.542969 47.957031 2.90625 48.058594 3.25 47.96875 L 10.75 45.96875 C 10.917969 45.914063 11.070313 45.816406 11.1875 45.6875 L 43.65625 13.25 C 44.054688 12.863281 44.058594 12.226563 43.671875 11.828125 C 43.285156 11.429688 42.648438 11.425781 42.25 11.8125 L 9.96875 44.09375 L 5.90625 40.03125 L 38.1875 7.75 C 38.488281 7.460938 38.578125 7.011719 38.410156 6.628906 C 38.242188 6.246094 37.855469 6.007813 37.4375 6.03125 C 37.40625 6.03125 37.375 6.03125 37.34375 6.03125 Z"></path>
                </svg>
                <svg onClick={() => {handleChangeAction("delete")}} className={`duration-200 cursor-pointer ${(action === "delete") ? "fill-red-500 scale-125" : "hover:fill-red-500 hover:scale-125"}`} xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="25" height="25" viewBox="0 0 40 50">
                    <path d="M 20.5 4 A 1.50015 1.50015 0 0 0 19.066406 6 L 14.640625 6 C 12.803372 6 11.082924 6.9194511 10.064453 8.4492188 L 7.6972656 12 L 7.5 12 A 1.50015 1.50015 0 1 0 7.5 15 L 8.2636719 15 A 1.50015 1.50015 0 0 0 8.6523438 15.007812 L 11.125 38.085938 C 11.423352 40.868277 13.795836 43 16.59375 43 L 31.404297 43 C 34.202211 43 36.574695 40.868277 36.873047 38.085938 L 39.347656 15.007812 A 1.50015 1.50015 0 0 0 39.728516 15 L 40.5 15 A 1.50015 1.50015 0 1 0 40.5 12 L 40.302734 12 L 37.935547 8.4492188 C 36.916254 6.9202798 35.196001 6 33.359375 6 L 28.933594 6 A 1.50015 1.50015 0 0 0 27.5 4 L 20.5 4 z M 14.640625 9 L 33.359375 9 C 34.196749 9 34.974746 9.4162203 35.439453 10.113281 L 36.697266 12 L 11.302734 12 L 12.560547 10.113281 A 1.50015 1.50015 0 0 0 12.5625 10.111328 C 13.025982 9.4151428 13.801878 9 14.640625 9 z M 11.669922 15 L 36.330078 15 L 33.890625 37.765625 C 33.752977 39.049286 32.694383 40 31.404297 40 L 16.59375 40 C 15.303664 40 14.247023 39.049286 14.109375 37.765625 L 11.669922 15 z"></path>
                </svg>
            </div>
            { (selectedExpertise && action === "update") ?
                <div className='flex gap-3'>
                    <input onInput={handleChangingExpertise} autoFocus ref={updateExpertiseRef} type='text' placeholder={selectedExpertise.expertise.expertiseName} className={`text-gray-700 border-1 bg-neutral-100 border-1 p-1 rounded-md shadow-lg`} />
                        <div className='flex justify-center items-center gap-1'>
                            {(displayConfirmationUpdate) && <img alt="" src='/verified.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleConfirmUpdating} />}
                            <img alt="" src='/cancel.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleCancelUpdating} />
                        </div>
                </div>
                :
                (action === "add") && 
                <div className='flex gap-3'>
                    <input autoFocus onInput={handleCreatingNewExpertise} ref={newExpertiseRef} type='text' placeholder="New Expertise" className={`text-gray-700 border-1 bg-neutral-100 border-1 p-1 rounded-md shadow-lg`} />
                        <div className='flex justify-center items-center gap-1'>
                            {(displayConfirmationAdd) && <img alt="" src='/verified.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleConfirmAdd} />}
                            <img alt="" src='/cancel.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleCancelAdd} />
                        </div>
                </div>
            }
            <div className="px-5 py-2 flex h-[85%] overflow-y-auto flex-wrap">
                {
                ( selectedOption === "Logicielle") ? 
                    <div className="content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full h-max flex-wrap p-2 flex gap-2">
                        {(expertisesLogicielle?.length > 0 ) ? 
                            expertisesLogicielle?.map( (expLogicielle,index) => {
                                return(
                                    (action === "update") ?
                                    <div onClick={() => { setSelectedExpertise({ expertise: expLogicielle, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs font-semibold text-white shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertise && selectedExpertise?.index === index) ? "scale-110 bg-blue-500" : "hover:scale-110 hover:opacity-100 opacity-70 bg-neutral-400 hover:bg-blue-500"}`}>
                                        <span className="text-md">{expLogicielle?.expertiseName}</span>
                                    </div>
                                    :
                                    (action === "delete") ?
                                    <div onClick={() => { setSelectedExpertiseToDelete({ expertise: expLogicielle, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs font-semibold text-white shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertiseToDelete && selectedExpertiseToDelete?.index === index) ? "scale-110 bg-red-500" : "hover:scale-110 hover:opacity-100 opacity-70 hover:bg-red-500 bg-neutral-400"}`}>
                                        <span className="text-md">{expLogicielle?.expertiseName}</span>
                                    </div>  
                                    :
                                    <div key={index} className={`cursor-default px-2 py-0.5 bg-neutral-400 text-xs font-semibold text-white shadow-lg rounded-md flex space-x-4 items-center`}>
                                        <span className="text-md">{expLogicielle?.expertiseName}</span>
                                    </div>
                                )
                            })
                            :
                            <div className='flex justify-center items-start'>
                                <span>Il n'y a pas des expertoses logicielles dans la base de données.</span> 
                            </div>
                        }
                    </div>
                    
                :
                    ( selectedOption === "Technique") ?
                        <div className="content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full h-max p-2 flex flex-wrap gap-2">
                            {(expertisesTechnique?.length > 0 ) ? 
                                expertisesTechnique?.map( (expTechnique,index) => {
                                    return(
                                        (action === "update") ?
                                        <div onClick={() => { setSelectedExpertise({ expertise: expTechnique, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5 text-xs font-semibold text-white shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertise && selectedExpertise?.index === index) ? "scale-110 bg-blue-500" : "hover:scale-110 hover:opacity-100 opacity-70 bg-neutral-400 hover:bg-blue-500"}`}>
                                            <span className="text-md">{expTechnique?.expertiseName}</span>
                                        </div>
                                        :
                                        (action === "delete") ?
                                        <div onClick={() => { setSelectedExpertiseToDelete({ expertise: expTechnique, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs text-white font-semibold shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertiseToDelete && selectedExpertiseToDelete?.index === index) ? "scale-110 bg-red-500" : "hover:scale-110 hover:opacity-100 opacity-70 hover:bg-red-500 bg-neutral-400"}`}>
                                            <span className="text-md">{expTechnique?.expertiseName}</span>
                                        </div>
                                        :
                                        <div key={index} className={`cursor-default px-2 py-0.5 bg-neutral-400 text-xs font-semibold text-white shadow-lg rounded-md flex space-x-4 items-center`}>
                                            <span className="text-md">{expTechnique?.expertiseName}</span>
                                        </div>
                                    )
                                })
                                :
                                <div className='flex justify-center items-start'>
                                    <span>Il n'y a pas des expertoses techniques dans la base de données.</span> 
                                </div>
                            }
                        </div>
                    :
                        <div className="content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full h-max p-2 flex flex-wrap gap-2">
                            {(expertisesMetiers?.length > 0 ) ? 
                                expertisesMetiers?.map( (expMetier,index) => {
                                    return(
                                        (action === "update") ?
                                        <div onClick={() => { setSelectedExpertise({ expertise: expMetier, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5 text-xs text-white font-semibold shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertise && selectedExpertise?.index === index) ? "scale-110 bg-blue-500" : "hover:scale-110 hover:opacity-100 opacity-70 bg-neutral-400 hover:bg-blue-500"}`}>
                                            <span className="text-md">{expMetier?.expertiseName}</span>
                                        </div>
                                        :
                                        (action === "delete") ?
                                        <div onClick={() => { setSelectedExpertiseToDelete({ expertise: expMetier, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs text-white font-semibold shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedExpertiseToDelete && selectedExpertiseToDelete?.index === index) ? "scale-110 bg-red-500" : "hover:scale-110 hover:opacity-100 opacity-70 hover:bg-red-500 bg-neutral-400"}`}>
                                            <span className="text-md">{expMetier?.expertiseName}</span>
                                        </div>
                                        :
                                        <div key={index} className={`cursor-default px-2 py-0.5 bg-neutral-400 text-xs font-semibold text-white shadow-lg rounded-md flex space-x-4 items-center`}>
                                            <span className="text-md">{expMetier?.expertiseName}</span>
                                        </div>
                                    )
                                })
                                :
                                <div className='flex justify-center items-start'>
                                    <span>Il n'y a pas des expertises métiers dans la base de données.</span> 
                                </div>
                            }
                        </div>
                }
                {actionLoader && <div className='absolute -bottom-10 -right-10 scale-50'><Loader/></div>}
            </div>
        </div>
    )
}


export default ExpertiseLayout