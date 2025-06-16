// import Loader from '@/components/Loader/Loader'
import React, { useState, useRef, useEffect, useMemo } from 'react'
import { ReactComponent as DeleteIcon} from '../../assets/SVGs/delete.svg'
import { ReactComponent as ArchiveIconSelected} from '../../assets/SVGs/archive-action-selected.svg'
import { ReactComponent as ArchiveIconUnselected} from '../../assets/SVGs/archive-action-unselected.svg'
import { ReactComponent as SearchIcon} from '../../assets/SVGs/search.svg'
import Loader from '../shared/Loader';
import Swal from 'sweetalert2'
import axios from "../../httpCommon";






const ProfilsArchiver = ({ handleClosePopup, mutateProfils, isOpen }) => {
    // --> Déclaration 
    const [ isLoading1, setIsLoading1 ] = useState(false)
    const [ listOfArchivedProfiles, setListOfArchivedProfiles ] = useState([])
    const [ listOfFiltredArchivedProfiles, setListOfFiltredArchivedProfiles ] = useState([])
    const [ filterByName, setFilterByName ] = useState('')

    // --> This function is used to fetch archived profiles
    const getArchivedProfiles = async () => {
        try {
            const response = await axios.get('/profilee/getArchived');
            if (response.status === 200) {
                //setFilteredProfilesApp(profils);
                setListOfArchivedProfiles(response.data);
                setListOfFiltredArchivedProfiles(response.data)
                setIsLoading1(false);
            } else {
                setIsLoading1(false);
                setListOfArchivedProfiles([])
            }
        }
        catch (err) {
            console.error('Error:', err);
            setIsLoading1(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            setIsLoading1(true);
            getArchivedProfiles();
        }
    }, [isOpen]);


    // -->  This function is to handle archive action 
    const handleDesarchive = async (id, nom, prenom) => {
        try {
            const prenomCap = prenom.charAt(0).toUpperCase() + prenom.slice(1);
            const nomCap = nom.toUpperCase()
            const result = await Swal.fire({
                html: `<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir réactiver le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  ? </h1> <br/> <br/>`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#93a84c",
                cancelButtonColor: "#5c5c5c",
                customClass: {
                    confirmButton: 'swal-button-size',
                    cancelButton: 'swal-button-size'
                },
                cancelButtonText: "Non, annuler!",
                confirmButtonText: "Oui, Archiver!"
            });
            if (result.isConfirmed) {

                const response = await axios.put(`/profil/${id}/updateUserFlag`);
                if (response.status === 200) {
                    setListOfFiltredArchivedProfiles( (prev) => prev.filter( (element) => element._id !== id))
                    setListOfArchivedProfiles( (prev) => prev.filter( (element) => element._id !== id))
                    mutateProfils( (prev) => prev.map( (element) => {
                        console.log("element", element)
                        if(element.value._id === id){
                          element.value.user.flag = true
                        }
                        return element
                      }))
                    Swal.fire({
                        html: `<h1 style="font-size: 23px;"> Le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  est réactivé!</h1> `,
                        timer: 1600,
                        timerProgressBar: true,
                        showConfirmButton: false,
                        icon: "success"
                    });
                } else {
                    let timerInterval;
                    Swal.fire({
                        html: '<h1 style="font-size: 23px;">  Echec  </h1> ',
                        timer: 1000,
                        timerProgressBar: true,
                        showConfirmButton: false,   
                        willClose: () => {
                            clearInterval(timerInterval);
                        },
                        icon: "error"
                    });
                }
            }
        } catch(error) {
            console.log("error related to non logic", error)
        }
    }
    const handleDeleteProfil = async (id, nom, prenom) => {
        try{
            const prenomCap = prenom.charAt(0).toUpperCase() + prenom.slice(1);
            const nomCap = nom.toUpperCase()
            const result = await Swal.fire({
                html: `<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir supprimer le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  ? </h1> <br/> <br/>`,
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#93a84c",
                cancelButtonColor: "#5c5c5c",
                customClass: {
                    confirmButton: 'swal-button-size',
                    cancelButton: 'swal-button-size'
                },
                cancelButtonText: "Non, annuler!",
                confirmButtonText: "Oui, Archiver!"
            });
            if (result.isConfirmed) {

                const response = await axios.delete(`/profil/delete/${id}`);
                if (response.status === 200) {
                    setListOfFiltredArchivedProfiles( (prev) => prev.filter( (element) => element._id !== id))
                    setListOfArchivedProfiles( (prev) => prev.filter( (element) => element._id !== id))
                    Swal.fire({
                        html: `<h1 style="font-size: 23px;"> Le profil de <h2 style="color: #93a84c">${prenomCap} ${nomCap}</h2>  est réactivé!</h1> `,
                        timer: 1600,
                        timerProgressBar: true,
                        showConfirmButton: false,
                        icon: "success"
                    });
                } else {
                    let timerInterval;
                    Swal.fire({
                        html: '<h1 style="font-size: 23px;">  Echec  </h1> ',
                        timer: 1000,
                        timerProgressBar: true,
                        showConfirmButton: false,   
                        willClose: () => {
                            clearInterval(timerInterval);
                        },
                        icon: "error"
                    });
                }
            }
        }catch(error){
            console.log(error)
        }
    }

    const handleSearchProfil = (event) => {
        const searchTerm = event.target.value
        const filteredProfils = listOfArchivedProfiles.filter( (element) => {
            return element.user.nom.toLowerCase().includes(searchTerm.toLowerCase()) || element.user.prenom.toLowerCase().includes(searchTerm.toLowerCase())
        })
        setListOfFiltredArchivedProfiles(filteredProfils)
    }

    const formatDate = (dateObject) => {
        const date = new Date(dateObject);
        // Format the date as DD/MM/YYYY
        const formattedDate = date.getUTCDate().toString().padStart(2, '0') + '/' + (date.getUTCMonth() + 1).toString().padStart(2, '0') + '/' + date.getUTCFullYear();
        return formattedDate;
    }


    return(
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg flex flex-col items-center md:h-[600px] overflow-y-auto relative h-screen w-full p-6 md:w-[90%] lg:w-[75%]">
                <form className="w-full mx-auto flex-1">
                    <h2 className="text-xl font-bold tracking-wide w-full text-center text-[#303633]">Profils archivés</h2>
                    <div className="flex flex-col mt-2 gap-2 flex-wrap justify-center">
                        <div className='flex justify-between items-center'>
                            <div className='flex flex-col w-1/4'>
                                <div className='flex items-center gap-3'>
                                    <label htmlFor="numTable" className="text-neutral-500 mb-0.5">Nom de filter</label>
                                    <SearchIcon />
                                </div>
                                <input onChange={(e) => {handleSearchProfil(e)}} type="text" name="numTable" id="numTable" className="rounded-md px-3 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none" />
                            </div>
                        </div>
                        <div className="w-full overflow-x-auto max-h-[300px]">
                            <table className="min-w-full border-collapse border border-white">
                                <tr>
                                    <th className="py-2 text-left text-neutral-700 border-b border-white">Nom de Profil</th>
                                    <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">Adresse Mail</th>
                                    <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">Date de création</th>
                                    <th className="py-2 text-center text-neutral-700 border-b border-white">Actions</th>
                                </tr>
                                {(!isLoading1) ?
                                    (listOfFiltredArchivedProfiles && listOfFiltredArchivedProfiles.length > 0) ?
                                        listOfFiltredArchivedProfiles.map( (element, index) => 
                                        <tr className='even:bg-chicago-100/60' key={index}>
                                            <th className="py-2 text-left text-neutral-700 border-b border-white">{(element?.user?.prenom)} {(element?.user?.nom || '').toUpperCase()}</th>
                                            <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">{element?.user?.email}</th>
                                            <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">{formatDate(element?.createdAt)}</th>
                                            <th className="py-2 text-center text-neutral-700 border-b bg-white flex items-center justify-center gap-x-2">
                                                <div className="disabled:cursor-not-allowed hover:opacity-60 duration-300 cursor-pointer" onClick={() => {handleDesarchive(element?._id, element?.user?.nom, element?.user?.prenom)}}>
                                                    <ArchiveIconUnselected className={`h-10 w-10 duration-300`} />
                                                </div>
                                                <div className="disabled:cursor-not-allowed hover:opacity-50 duration-300 cursor-pointer" onClick={() => {handleDeleteProfil(element?._id, element?.user?.nom, element?.user?.prenom)}}>
                                                    <DeleteIcon className={`h-10 w-10 duration-300`} />
                                                </div>
                                            </th>
                                        </tr> 
                                        ) 
                                    :
                                    <tr>
                                    <td colSpan="6" className="text-center">
                                        <div className='flex flex-col items-center justify-center'>
                                            <img alt="" src="/no-data.png" className='max-w-[40vh]' />
                                            <h3>No data found!</h3>
                                        </div>
                                    </td>
                                    </tr>
                                :      
                                <div className='relative left-64 top-5'>
                                    <Loader />
                                </div>  
                                }
                            </table>
                        </div>
                    </div>
                    <div className='flex items-center justify-end gap-x-4 absolute bottom-5 right-10'>
                        <div className="flex items-end justify-end gap-x-3">
                            <button onClick={handleClosePopup} type='button' className="h-10 w-32 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sushi-100 duration-200 delay-75 will-change-transform bg-white rounded-md border-2 border-sushi-500 text-sushi-500 flex items-center justify-center">
                                Annuler
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div >
    )
}


export default ProfilsArchiver