import React from 'react'

const CVPage = ({ index, user, profile, screenDPI }) => {
    if (!user?._id || !profile?._id) return <></>
    return (
        <div style={{
            height: "210mm",
            width: "297mm",
            marginInline: "auto",
            backgroundColor: "white"
        }} id={`preview_page_${index}`} className='flex flex-col border border-neutral-300'>
            <div className='h-[25mm] flex items-start justify-between px-3'>
                <div className='ml-px mt-4'>
                    <p className='text-3xl w-fit font-montserrat-bold text-black'>{(user?.prenom ? user?.prenom.charAt(0).toUpperCase() + user?.prenom.slice(1) : "") + " " + user?.nom.toUpperCase()}</p>
                    <p className='text-lg text-neutral-900 font-montserrat mt-1 leading-none'>Consultant {profile?.grade?.gradeName ? profile?.grade?.gradeName : ""} - {profile?.metier?.metierName ? profile?.metier?.metierName : ""} - {profile?.poste?.years ? profile?.poste.years + " ans d'expériences" : ""}</p>
                </div>
                <img className='w-52 mr-10 mt-5' src="https://i.ibb.co/4RbSfdx/logoTW.png" alt="logo teamwill" />
            </div>
            <div className='flex flex-col w-full h-[185mm]'>
                <div style={{ height: "12.7mm" }} className='w-[93%] pl-3 flex items-center justify-start ml-auto'>
                    <h2 className='text-lg text-[#046167] font-montserrat-bold mb-1 w-fit'>Expériences significatives (suite) </h2>
                </div>
                <div className='flex items-start pl-3'>
                    <div style={{ height: (185 - 25.4) + "mm" }} className='bg-gradient-to-br from-[rgba(147,169,76,0.87)] to-[#00485F] overflow-hidden flex flex-col w-[6%] p-3'></div>
                    <div className='bg-[#F2F2F2] flex flex-col w-[97%] h-full ml-auto px-7 p-3 preview_content'></div>
                </div>
                <div style={{ height: "12.7mm" }} className='w-[93%] pl-3 ml-auto'>
                </div>
            </div>
        </div>
    )
}

export default CVPage