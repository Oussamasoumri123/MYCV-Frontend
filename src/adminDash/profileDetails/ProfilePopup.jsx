/** 
 * @author Raed Bouafif
 * Profile Popup vue
 */

/*IMPORTS*/
import './ProfilePopup.css'
import ExpertiseSignificative from '../components/experience/ExpertiseSignificative'
/*ENDIMPORTS*/

const ProfilePopup = ({profile, closeCallBack, setProfile}) => {

    console.log(profile)
    const handleClosePopup = () => {
        closeCallBack(true)
        setProfile(null)
    }

    return(
        <div className="popupContainer ">
            <div className="popup relative flex bg-white">
                <div className='closePopup absolute right-4'>
                    <img alt="" src='/cancel.png' className='w-[5vh] h-[5vh] cursor-pointer hover:opacity-80' onClick={handleClosePopup}  />
                </div>
                <div className='w-1/2  mt-10 overflow-y-auto'>
                    <div className='w-full h-fit flex flex-col items-center gap-3'>
                        <img alt="" src={profile?.images} className='rounded-full w-[15vh] h-[15vh]' />
                        <div className='aboutUser flex-start'>
                            <h3 className='text-xl font-semibold ml-auto'>{profile?.user?.prenom.toUpperCase()} {profile?.user?.nom.toUpperCase()}</h3>
                            <span className='font-semibold underline'>{profile?.user?.email}</span>
                            <div className='flex justify-around'>
                                <div className='flex items-center gap-1'>
                                    <img alt="" src='/location.png' className='w-5' />
                                    <span>{profile?.user?.pays}</span>
                                </div>
                                <div className='flex items-center gap-2'>
                                    <img alt="" src='/telephone-call.png' className='w-5' />
                                    <span>{profile?.user?.telephone}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mt-5 flex justify-center gap-5'>
                        <div className='Langues ml-15'>
                            <h3>Langues: </h3>
                        </div>
                        { ( profile?.langues?.FR === true ) && <div className='france flex items-center justify-center space-x-1'>
                            <img alt="" src='/france1.png' className='w-5' />
                            <span className='text-xs font-semibold'>FR</span>
                        </div>}
                        { ( profile?.langues?.DE === true ) && <div className='france flex items-center justify-center space-x-1'>
                            <img alt="" src='/german.png' className='w-5' />
                            <span className='text-xs font-semibold'>DE</span>
                        </div> }
                        { ( profile?.langues?.IT === true ) && <div className='france flex items-center justify-center space-x-1'>
                            <img alt="" src='/italy.png' className='w-5' />
                            <span className='text-xs font-semibold'>IT</span>
                        </div> }
                        { ( profile?.langues?.EN === true ) && <div className='france flex items-center justify-center space-x-1'>
                            <img alt="" src='/united-states.png' className='w-5' />
                            <span className='text-xs font-semibold'>EN</span>
                        </div> }
                        { ( profile?.langues?.ES === true ) && <div className='france flex items-center justify-center space-x-1'>
                            <img alt="" src='/spain.png' className='w-5' />
                            <span className='text-xs font-semibold'>ES</span>
                        </div> }
                    </div>
                    <div className='mt-3'>
                        <div className='desc'>
                            <p className='text-xs text-left flex items-center gap-4'><span className='text-sm font-semibold'>Description: </span>{profile?.description ? profile?.description : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>}</p>
                        </div>
                        <div className='poste'>
                            <p className='text-xs text-left flex items-center gap-4'><span className='text-sm font-semibold'>Poste: </span><span className='text-greenTW'>{profile?.poste?.name ? profile?.poste?.name : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>}</span> - {profile?.poste?.years ? profile.poste?.years + 'ans' : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>}</p>
                        </div>
                        <div className='grade'>
                            <p className='text-xs text-left flex items-center gap-4'><span className='text-sm font-semibold'>Grade: </span><span>{profile?.grade?.gradeName ? profile?.grade?.gradeName : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>}</span></p>
                        </div>
                        <div className='metier'>
                            <p className='text-xs text-left flex items-center gap-4'><span className='text-sm font-semibold'>Métier: </span><span>{profile?.metier?.metierName ? profile?.metier?.metierName : <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>}</span></p>
                        </div>
                        <div className='competence'>
                            <p className='text-xs text-left'>
                                <span className={`text-sm font-semibold ${(profile?.competences && profile?.competences?.length > 0) ? '' : 'flex items-center gap-4'}`}>
                                    Compétence: {(profile?.competences && profile?.competences?.length > 0) ?profile?.competences?.map( (element,index) => {
                                        if( profile?.competences?.length === index+1){
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element}</span>
                                            )
                                        }else{
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element} - </span>
                                            )
                                        }
                                    })
                                    :
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                    }
                                </span>
                            </p>
                        </div>
                        <div className='exeprtiseTech'>
                            <p className='text-xs text-left'>
                                <span className={`text-sm font-semibold ${(profile?.expTechniques && profile?.expTechniques?.length > 0) ? '' : 'flex items-center gap-4'}`}>
                                    Expertises Technique: {(profile?.expTechniques && profile?.expTechniques?.length > 0) ? profile?.expTechniques?.map( (element,index) => {
                                        if( profile?.expTechniques?.length === index+1){
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element}</span>
                                            )
                                        }else{
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element} - </span>
                                            )
                                        }
                                    })
                                    :
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                    }
                                </span>
                            </p>
                        </div>
                        <div className='exeprtiseLogicielle'>
                            <p className='text-xs text-left'>
                                <span className={`text-sm font-semibold ${(profile?.expLogicielles && profile?.expLogicielles?.length > 0) ? '' : 'flex items-center gap-4'}`}>
                                    Expertises Logicielle: {(profile?.expLogicielles && profile?.expLogicielles?.length > 0) ? profile?.expLogicielles?.map( (element,index) => {
                                        if( profile?.expLogicielles?.length === index+1){
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element}</span>
                                            )
                                        }else{
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element} - </span>
                                            )
                                        }
                                    })
                                    :
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                    }
                                </span>
                            </p>
                        </div>
                        <div className='exeprtiseTech'>
                            <p className='text-xs text-left'>
                                <span className={`text-sm font-semibold ${(profile?.expMetiers && profile?.expMetiers?.length > 0) ? '' : 'flex items-center gap-4'}`}>
                                    Expertises Métier: {(profile?.expMetiers && profile?.expMetiers?.length > 0) ? profile?.expMetiers?.map( (element,index) => {
                                        if( profile?.expMetiers?.length === index+1){
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element}</span>
                                            )
                                        }else{
                                            return(
                                                <span className='text-xs font-normal' key={index}>{element} - </span>
                                            )
                                        }
                                    })
                                    :
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"> <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                                    }
                                </span>
                            </p>
                        </div>
                    </div> 
                </div>
                { (profile?.expSignificatives) && <div className='flex-1 w-1/2 mt-10'>
                    <ExpertiseSignificative expSignificatives={profile?.expSignificatives} />
                </div>}
            </div>
        </div>
    )
}


export default ProfilePopup