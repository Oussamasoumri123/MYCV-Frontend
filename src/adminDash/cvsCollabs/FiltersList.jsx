import React, { useState, useEffect } from 'react';
import { ReactComponent as DeleteIcon } from '../../assets/SVGs/delete.svg';
import { ReactComponent as SearchIcon } from '../../assets/SVGs/search.svg';
import Loader from '../shared/Loader';
import Swal from 'sweetalert2'
import axios from "../../httpCommon";

const FiltersList = ({ handleClosePopup, onSelectFilter, isOpen }) => {
    const [isLoadingFilter, setIsLoadingFilter] = useState(false);
    const [filtersList, setFiltersList] = useState([]);
    const [filtredListOfFilters, setFiltredListOfFilters] = useState([]);

    
    useEffect(() => {
        setIsLoadingFilter(true);
        const getAllFilters = async () => {
            try {
                const response = await axios.get('/filter/getAllFilters');
                if (response.status === 200) {
                    // const returnedData = removeValueAndLabel(response.data.filters);
                    setFiltersList(response.data.filters);
                    setFiltredListOfFilters(response.data.filters);
                } else if (response.status === 204) {
                    // Handle no data case
                }
            } catch (err) {
                alert("Internal Server error");
            } finally {
                setIsLoadingFilter(false);
            }
        };

        getAllFilters();
    }, []);

    const handleSearchFilter = (event) => {
        const searchTerm = event.target.value
        const search = filtersList.filter( (element) => {
            return element.filterName.toLowerCase().includes(searchTerm.toLowerCase())
        })
        setFiltredListOfFilters(search)
    }


    // --> This function is used to handle delete confirmation with modal sweetalert
    const handleConfirmationDeleteFilter = async(filterID) => {
        Swal.fire({
        html: '<h1 style="font-size: 20px;"> Êtes-vous certain de vouloir supprimer ce filtre ? </h1> <br/> <br/>',
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#93a84c",
        cancelButtonColor: "#5c5c5c",
        customClass: {
            confirmButton: 'swal-button-size',
            cancelButton: 'swal-button-size'
        },
        cancelButtonText:"Non, annuler!",
        confirmButtonText: "Oui, supprimer!"

        }).then((result) => {
        if (result.isConfirmed) {
            handleDeleteFilter(filterID);
            let timerInterval;
            Swal.fire({
            html: '<h1 style="font-size: 20px;"> Supprimée </h1> ',
            timer: 500,
            timerProgressBar: true,
            showConfirmButton: false,
            willClose: () => {
                clearInterval(timerInterval);
            },
            icon: "success"
            });
        }
        });
    }

    const handleDeleteFilter = async (id) => {
        try{
            const response = await axios.delete(`/filter/delete/${id}`)
            if (response.status === 200){
              const newListOfFiltersFiltered = filtredListOfFilters.filter( (element) => element._id !== id)
              const newListOfFilters = filtersList.filter( (element) => element._id !== id)
              setFiltersList(newListOfFilters)
              setFiltredListOfFilters(newListOfFiltersFiltered)
            }else{
              alert("Collection Not found in database!")
            }
        }catch(err){
            console.log(err)
            alert("Some error occured please retry!")
        } 
    }


    const handleApplyFilter = (filter) => {
        console.log("filterrrrrrrrrrrr", filter);
        onSelectFilter(filter);
        handleClosePopup();
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
            <div className="bg-white rounded-lg shadow-lg min-h-[300] flex flex-col items-center max-h-[600px] overflow-y-auto relative h-screen md:h-auto w-full p-6 md:w-[90%] lg:w-[80%]">
                <form className="w-full mx-auto flex-1">
                    <h2 className="text-xl font-bold tracking-wide w-full text-center text-[#303633]">Filters enregistrés</h2>
                    <div className="flex flex-col mt-2 gap-2 flex-wrap justify-center">
                        <div className='flex justify-between items-center'>
                            <div className='flex flex-col w-1/4'>
                                <div className='flex items-center gap-3'>
                                    <label htmlFor="numTable" className="text-neutral-500 mb-0.5">Nom de filter</label>
                                    <SearchIcon />
                                </div>
                                <input onInput={(e) => {handleSearchFilter(e)}} type="text" name="numTable" id="numTable" className="rounded-md px-3 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none" />
                            </div>
                        </div>
                        <div className="w-full overflow-x-auto max-h-[300px]">
                            <table className="min-w-full bg-white border-collapse border border-white">
                                <thead>
                                    <tr>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white">Nom</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">Grade</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">Poste</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell">Compétence</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell">Exp. Technique</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell">Exp. Logicielle</th>
                                        <th className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell">Exp. Métier</th>
                                        <th className="py-2 text-center text-neutral-700 border-b border-white">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {isLoadingFilter ? (
                                        <tr className="text-center">
                                            <td colSpan="8">
                                                <Loader />
                                            </td>
                                        </tr>
                                    ) : (
                                        filtredListOfFilters.length > 0 ? (
                                            filtredListOfFilters.map((element) => (
                                                <tr className='even:bg-chicago-100/60 group bg-white hover:bg-gray-200' key={element._id}>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white cursor-pointer" onClick={() => handleApplyFilter(element)}>{element.filterName}</td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.grade.length > 0
                                                            ? element.filter.grade.map((gradeObject, index1) => (
                                                                <div key={gradeObject._id}>
                                                                    {gradeObject.gradeName}
                                                                </div>
                                                            ))
                                                            : "-"}
                                                    </td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.poste || "-"}
                                                    </td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.competences.length > 0
                                                            ? element.filter.competences.map((competence, index) => (
                                                                (typeof competence === 'string') ?
                                                                    <div key={competence}>
                                                                        {competence}
                                                                    </div>
                                                                    :
                                                                    <div key={index}>
                                                                        {competence.label}
                                                                    </div>
                                                            ))
                                                            : "-"}
                                                            {element.filter.competences.length > 0
                                                            ? element.filter.competences.map((competence, index) => (
                                                                (typeof competence === 'string') ?
                                                                    <div key={competence}>
                                                                        {competence}
                                                                    </div>
                                                                    :
                                                                    <div key={index}>
                                                                        {competence.label}
                                                                    </div>
                                                            ))
                                                            : "-"}
                                                    </td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.expTechniques.length > 0
                                                            ? element.filter.expTechniques.map((expTechnique, index) => (
                                                                (typeof expTechnique === 'string') ?
                                                                    <div key={expTechnique}>
                                                                        {expTechnique}
                                                                    </div>
                                                                    :
                                                                    <div key={index}>
                                                                        {expTechnique.label}
                                                                    </div>

                                                            ))
                                                            : "-"}
                                                    </td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.expLogicielles.length > 0
                                                            ? element.filter.expLogicielles.map((expLogicielle, index) => (
                                                                (typeof expLogicielle === 'string') ?
                                                                    <div key={expLogicielle}>
                                                                        {expLogicielle}
                                                                    </div>
                                                                    :
                                                                    <div key={index}>
                                                                        {expLogicielle.label}
                                                                    </div>
                                                            ))
                                                            : "-"}
                                                    </td>
                                                    <td className="py-2 text-left text-neutral-700 border-b border-white hidden lg:table-cell cursor-pointer" onClick={() => handleApplyFilter(element)}>
                                                        {element.filter.expMetiers.length > 0
                                                            ? element.filter.expMetiers.map((expMetier, index) => (
                                                                (typeof expMetier === 'string') ? 
                                                                <div key={expMetier}>
                                                                    {expMetier}
                                                                </div>
                                                                :
                                                                <div key={index}>
                                                                    {expMetier.label}
                                                                </div>      
                                                            ))
                                                            : "-"}
                                                    </td>
                                                    <td className="bg-white pl-32 lg:pl-6 ">
                                                        <div onClick={() => handleConfirmationDeleteFilter(element._id)} className="disabled:cursor-not-allowed hover:opacity-50">
                                                            <DeleteIcon className={`h-10 w-10 fill-red-500 duration-300`} />
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="8" className="text-center">
                                                    <div className='flex flex-col items-center justify-center'>
                                                        <img alt="" src="/no-data.png" className='max-w-[40vh]' />
                                                        <h3>No data found!</h3>
                                                    </div>
                                                </td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        </div>
                        <div className="flex items-end justify-end gap-x-3 relative mt-10">
                            <button type='button' onClick={handleClosePopup} className="h-10 w-32 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sushi-50 duration-200 delay-75 will-change-transform bg-white rounded-md border-2 border-sushi-500 text-sushi-500 flex items-center justify-center">
                                Annuler
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div >
    );
}

export default FiltersList;
