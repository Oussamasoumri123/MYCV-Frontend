import React, { useState, useRef, useEffect, useMemo } from 'react'




const CreateFilter = ({ handleClosePopup, onSaveFilter, isOpen }) => {
    const [filterName, setFilterName] = useState('');
    useEffect(() => {
    if (!isOpen) {
        setFilterName('');
    }
    }, [isOpen]);

    const handleSaveFilter = () => {
    onSaveFilter(filterName);
    handleClosePopup();
    };


    return(
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg max-h-[300] flex flex-col items-center overflow-y-auto relative h-screen md:h-auto w-full p-6 md:w-1/2">
                <form className="w-full mx-auto flex-1">
                    <h2 className="text-xl font-bold tracking-wide w-full text-center text-[#303633]">Enregistrer nouveau filtre</h2>
                    <div className="flex flex-col mt-8 gap-2 flex-wrap justify-center">
                        <div className='flex justify-between items-center'>
                            <div className='flex flex-col w-full px-6'>
                                <label htmlFor="numTable" className="text-neutral-500 mb-0.5">Nom de filter</label>
                                <input 
                                    type="text"
                                    name="numTable" 
                                    id="numTable" 
                                    className="rounded-md px-3 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none" 
                                    value={filterName}
                                    onChange={(e) => setFilterName(e.target.value)}    
                                />
                            </div>
                            
                        </div>
                    </div>
                    <div className='flex items-center justify-end mt-10 gap-x-4'>
                        <div className="flex items-end justify-end gap-x-3 relative">
                            <button onClick={handleClosePopup} type='button' className="h-10 w-32 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sushi-100 duration-200 delay-75 will-change-transform bg-white rounded-md border-2 border-sushi-500 text-sushi-500 flex items-center justify-center">
                                Annuler
                            </button>
                        </div>
                        <div className="flex items-end justify-end gap-x-3 relative">
                            <button type='button' disabled={!filterName} onClick={handleSaveFilter} className={` ${(!filterName) ? "bg-gray-300 cursor-not-allowed" : "hover:bg-sushi-50 hover:text-sushi-500 bg-sushi-500 border-sushi-500"} h-10 w-32 duration-200 delay-75 will-change-transform rounded-md border-2 text-white flex items-center justify-center`}>
                                Enregistrer
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div >
    )
}


export default CreateFilter