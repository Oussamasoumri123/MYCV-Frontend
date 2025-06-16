/** 
 * @author Raed Bouafif
 * Competence component - Layout
 */

/*IMPORTS*/
import { useState, useEffect, useRef } from 'react'
import Loader from '../../../shared/Loader'
import axios from "../../../../httpCommon";
/*ENDINPORTS*/

const CompetenceLayout = ({competences, competencesState}) =>{
    //states
    const [ action, setAction ] = useState(null)
    const [ selectedCompetenceToUpdate, setSelectedCompetenceToUpdate ] = useState(null)
    const [ displayConfirmationUpdate, setDisplayConfirmationUpdate] = useState(false)
    const [ displayConfirmationAdd, setDisplayConfirmationAdd] = useState(false)
    const [ selectedCompetenceToDelete, setSelectedCompetenceToDelete] = useState(null)
    const [ actionLoader, setActionLoader ] = useState(false)

    const updateCompetenceRef = useRef(null)
    const newCompetenceRef = useRef(null)

    //handle changing the action
    const handleChangeAction = (type) => {
        if( type !== action){
            setSelectedCompetenceToUpdate(null)
            setSelectedCompetenceToDelete(null)
            if(type==="add") setAction("add")
            else if(type==="update") setAction("update")
            else setAction("delete")
        }
    }

    /** SECTION FOR UPDATING COMPETENCE  **/

        // triggers when onInput Event on changing the name of the Competence
        const handleChangingCompetence = () => {
            if((updateCompetenceRef.current.value !== "") && (updateCompetenceRef.current.value !== selectedCompetenceToUpdate.competence.competenceName)){
                setDisplayConfirmationUpdate(true)
            }else{
                setDisplayConfirmationUpdate(false) 
            }
        }

        // handle cancel the update action
        const handleCancelUpdating = () => {
            updateCompetenceRef.current = null
            setSelectedCompetenceToUpdate(null)
        }

        //handle confirming the update
        const handleConfirmUpdating = async () => {
            try{
                setActionLoader(true)
                const response = await axios({
                    method: "put",
                    url :`/poste/updateCompetence/${selectedCompetenceToUpdate.competence?._id}`,
                    data: {competenceName: updateCompetenceRef?.current.value},
                    headers: { "Content-Type": "application/json"}
                })
                if(response.status === 200){
                    const newCompetences = competences.filter( (element) => element._id !== selectedCompetenceToUpdate?.competence?._id)
                    competencesState([...newCompetences, response.data?.competence])
                    setActionLoader(false)
                    setSelectedCompetenceToUpdate(null) 
                    setDisplayConfirmationUpdate(false)
                }else if (response.status === 404){
                    alert("Competence with id not found")
                    setActionLoader(false)
                }
            }catch(err){
                setActionLoader(false)
                if(err.response.status === 409){
                    alert("Le nom de la compétence donnée déja existe dans la base de données.")
                }else if (err.response.status === 404){
                    alert(`compétence with id ${selectedCompetenceToUpdate?.competence?._id} Not Found`)
                }else{
                    alert("Internal Server error")
                }
            }
            
        }
    /** END SECTION OF UPDATING Competence **/

    /** START SECTION FOR CREATING NEW Competence **/
    // handle Creating new Competence onInput 
        const handleCreatingNewCompetence = () => {
            if(newCompetenceRef.current.value !== ""){
                setDisplayConfirmationAdd(true)
            }else{
                setDisplayConfirmationAdd(false)
            }
        }

        //handle Cancel Creating new Competence
        const handleCancelAdd = () => {
            newCompetenceRef.current = null
            setAction(null)
        }

        //handle Confirm Creating a new Competence
        const handleConfirmAdd = async() => {
            try{
                setActionLoader(true)
                const response = await axios({
                    method: "post",
                    url :'/poste/createCompetence',
                    data: {competenceName: newCompetenceRef.current.value},
                    headers: { "Content-Type": "application/json"}
                })
                if(response.status === 201){
                    competencesState([...competences, response.data.competence])
                    setActionLoader(false)
                    setDisplayConfirmationAdd(false)
                    setAction(null)
                }else{
                    alert("Some error Occured")
                    setActionLoader(false)
                }
            }catch(err){
                setActionLoader(false)
                if(err.response.status === 409){
                    alert("La compétence donnée déja existe dans la base de données.")
                }else{
                    alert("Internal Server error")
                }
            }  
        }
    /** END SECTION OF CREATING NEW Competence **/

    /** START SECTION OF DELETING AN Competence **/
        useEffect( () => {            
            const deleteCompetence = async() => {
                setActionLoader(true)
                try{
                    const response = await axios({
                        method: "delete",
                        url :`/poste/deleteCompetence/${selectedCompetenceToDelete?.competence?._id}`,
                        headers: { "Content-Type": "application/json"}
                    })
                    if(response.status === 200){
                        setActionLoader(false)
                        const newCompetence = competences.filter( (element) => element._id !== selectedCompetenceToDelete?.competence?._id)
                        competencesState(newCompetence)
                        setSelectedCompetenceToDelete(null)
                    }
                }catch(err){
                    setActionLoader(false)
                    if(err.response?.status === 404){
                        alert(`compétence with id ${selectedCompetenceToDelete?.competence?._id} Not Found`)
                    }else{
                        alert("Internal Server Error")
                    }                    
                }
            }
            if(selectedCompetenceToDelete){
                deleteCompetence()
            }
            //eslint-disable-next-line
        }, [selectedCompetenceToDelete])

    /** END SECTION OF DELETING Competence **/

    return(
        <div className="h-full w-full flex flex-col gap-2">
            <div className='flex flex-row justify-center items-center w-full gap-1'>
                <span className='text-lg font-semibold text-gray-700 bg-greenTW/50 p-1 rounded-md shadow-md shadow-greenTW/60'>Compétences</span>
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
            { (selectedCompetenceToUpdate && action === "update") ?
                <div className='flex gap-3'>
                    <input onInput={handleChangingCompetence} autoFocus ref={updateCompetenceRef} type='text' placeholder={selectedCompetenceToUpdate.competence.competenceName} className='text-gray-700 bg-neutral-100 border-1 p-1 rounded-md shadow-lg' />
                        <div className='flex justify-center items-center gap-1'>
                            {(displayConfirmationUpdate) && <img alt="" src='/verified.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleConfirmUpdating} />}
                            <img alt="" src='/cancel.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleCancelUpdating} />
                        </div>
                </div>
                :
                (action === "add") && 
                <div className='flex gap-3'>
                    <input autoFocus onInput={handleCreatingNewCompetence} ref={newCompetenceRef} type='text' placeholder="New Competence" className='text-gray-700 bg-neutral-100 border-1 p-1 rounded-md shadow-lg' />
                        <div className='flex justify-center items-center gap-1'>
                            {(displayConfirmationAdd) && <img alt="" src='/verified.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleConfirmAdd} />}
                            <img alt="" src='/cancel.png' className='w-5 h-5 duration-200 hover:scale-125 hover:opacity-80' onClick={handleCancelAdd} />
                        </div>
                </div>
            }
            <div className="px-5 py-2 flex h-[85%] overflow-y-auto flex-wrap">
                <div className="content bg-neutral-100 rounded-lg shadow-md shadow-gray-300 w-full h-max flex-wrap p-2 flex gap-2">
                    {(competences?.length > 0 ) ? 
                        competences?.map( (competence,index) => {
                            return(
                                (action === "update") ?
                                <div onClick={() => { setSelectedCompetenceToUpdate({ competence: competence, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs font-semibold text-white shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedCompetenceToUpdate && selectedCompetenceToUpdate?.index === index) ? "scale-110 bg-green-500" : "hover:scale-110 hover:opacity-100 opacity-70 bg-neutral-400 hover:bg-green-500"}`}>
                                    <span className="text-md">{competence.competenceName}</span>
                                </div>
                                :
                                (action === "delete") ?
                                <div onClick={() => { setSelectedCompetenceToDelete({ competence: competence, index: index }) }} key={index} className={`cursor-pointer px-2 py-0.5  text-xs font-semibold text-white shadow-lg rounded-md flex space-x-5 items-center duration-200 ${(selectedCompetenceToDelete && selectedCompetenceToDelete?.index === index) ? "scale-110 bg-red-500" : "hover:scale-110 hover:opacity-100 opacity-70 hover:bg-red-500 bg-neutral-400"}`}>
                                    <span className="text-md">{competence.competenceName}</span>
                                </div>  
                                :
                                <div key={index} className={`cursor-default px-2 py-0.5 bg-neutral-400 font-semibold text-xs text-white shadow-lg rounded-md flex space-x-4 items-center`}>
                                    <span className="text-md">{competence.competenceName}</span>
                                </div>
                            )
                        })
                        :
                        <div className='flex justify-center items-start'>
                            <span>Il n'y a pas des compétences dans la base de données.</span> 
                        </div>
                    }
                </div>
                {actionLoader && <div className='absolute -bottom-10 -right-10 scale-50'><Loader/></div>}
            </div>
        </div>
    )
}


export default CompetenceLayout