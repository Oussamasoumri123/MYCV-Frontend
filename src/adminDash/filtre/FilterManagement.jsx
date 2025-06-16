import React from 'react';
import { useState, useEffect, useRef} from 'react';
import Loader2 from '../shared/Loader2';
import '../shared/DashStyle.css'; 
import Swal from 'sweetalert2'

import {Trash2,UserRoundSearch} from "lucide-react";
import axios from "../../httpCommon";
 
const FilterManagement = () =>{

  const [ listOfFilters, setListeOfFilters ] = useState([])
  const [ numberOfFilters , setNumberOfFilters ] = useState(null)
  const [ offset, setOffset ] = useState(0)
  const [ isLoading, setIsLoading ] = useState(false)

  const handlePageChange = (pageIndex) => {
    setOffset(pageIndex);
  };

  const calculMaxPages = (numberElements) => {
    return Math.ceil(numberElements / 10);
  };

  const handleNextPage = (action) => {
    if(action === "minus"){
      setOffset(offset-1)
    }else{
      setOffset(offset+1)
    }
  }

  useEffect( () => {
    setIsLoading(true)
    const getAllFilters = async () => {
      try{
        const response = await axios.get(`/filter/getAllFilters?offset=${offset}`);
        if (response.status === 200) {
          response.data.filters = response.data.filters.map( (element) => {return {label: element.filterName, value: element}})
          setListeOfFilters(response.data.filters)
          console.log(response.data.filters)
          setNumberOfFilters(response.data.countDocs)
          setIsLoading(false)
        }else if (response.status === 204){
          setListeOfFilters([])
          // There is no filter saved in database
          setIsLoading(false)
        }
      }catch(err){
       
        alert("Internal Server error")
      }
    }
    getAllFilters()
  }, [offset])


  // **  Handle deleting Filter  **

  // --> This function is used to handle delete confirmation with modal sweetalert
  const handleSuppressionFilterConfirmation = async(filterID) => {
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
        handleSuppressionFilterDB(filterID);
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
    });}

    // --> This function is used to handle delete confirmation in database  (called in previous one)
    const handleSuppressionFilterDB = async(filterID) => {
    try{
      const response = await axios.delete(`/filter/delete/${filterID}`)
      if (response.status === 200){
        const newListOfFilters= listOfFilters.filter( (element) => element.value._id !== filterID)
        setListeOfFilters(newListOfFilters)
      }else{
        alert("Collection Not found in database!")
      }
    }catch(err){
      alert("Some error occured please retry!")
    } 
  }


  return (
   <>
     {(isLoading) ? <div className='flex h-full justify-center items-center'><Loader2 /></div> :
   <section className="flex-grow w-full scrollable-content">
  
            
    <div className="overflow-y-auto pb-2 px-4">
   
                {(listOfFilters && listOfFilters?.length > 0) ? <table className="min-w-full divide-y divide-gray-300 table-auto w-full whitespace-no-wrap relative border border-gray-300">
                    <thead className="bg-gray-100/30 border-y border-greenTW">
                                    <tr>
                                        <th scope="col" className="py-3.5 px-4 text-xs font-medium text-left rtl:text-right text-gray-700">
                                            <div className="flex items-center gap-x-3">
                                               <button className="flex items-center gap-x-2">
                                                    <span>Nom du filtre</span>
                                                    <svg className="h-3" viewBox="0 0 10 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M0.722656 9.60832L3.09974 6.78633H0.811638V5.87109H4.35819V6.78633L2.01925 9.60832H4.43446V10.5617H0.722656V9.60832Z" fill="currentColor" stroke="currentColor" strokeWidth="0.1" />
                                                        <path d="M8.45558 7.25664V7.40664H8.60558H9.66065C9.72481 7.40664 9.74667 7.42274 9.75141 7.42691C9.75148 7.42808 9.75146 7.42993 9.75116 7.43262C9.75001 7.44265 9.74458 7.46304 9.72525 7.49314C9.72522 7.4932 9.72518 7.49326 9.72514 7.49332L7.86959 10.3529L7.86924 10.3534C7.83227 10.4109 7.79863 10.418 7.78568 10.418C7.77272 10.418 7.73908 10.4109 7.70211 10.3534L7.70177 10.3529L5.84621 7.49332C5.84617 7.49325 5.84612 7.49318 5.84608 7.49311C5.82677 7.46302 5.82135 7.44264 5.8202 7.43262C5.81989 7.42993 5.81987 7.42808 5.81994 7.42691C5.82469 7.42274 5.84655 7.40664 5.91071 7.40664H6.96578H7.11578V7.25664V0.633865C7.11578 0.42434 7.29014 0.249976 7.49967 0.249976H8.07169C8.28121 0.249976 8.45558 0.42434 8.45558 0.633865V7.25664Z" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </th>
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700"> Cr1- Grade </th>
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700"> Cr2- Poste</th>
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700">Cr3- Compétence</th>    
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700">Cr4- Exp. Technique</th>
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700">Cr5- Exp. Logicielle</th>
                                        <th scope="col" className="px-4 py-3.5 text-xs font-medium text-left rtl:text-right text-gray-700">Cr6- Exp. Métier</th>
                                        <th scope="col" className="relative py-3.5 px-4"><span className="sr-only">Actions</span></th>
                                   </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-300">
                                    {/* Your table rows here */}
                                    {listOfFilters?.map((item, key) => (
                                     
                                   
                                  <tr>{console.log("comppppp" ,item)}
                                      <td className="px-4 py-4 text-xs text-left font-medium text-gray-500 whitespace-nowrap">
                                         {item?.label ? <span> {item?.label} </span> : <p className='px-2'>  --  </p>}
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                       {item?.value?.filter?.grade?.length>0 ? <span>{item?.value?.filter?.grade?.map((gr)=>(
                                            <ul>
                                              <li>{gr?.gradeName}</li>
                                            </ul>
                                          ))} </span> : <p className='px-2'>  --  </p> }
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                          {item?.value?.filter?.poste?.length>0 ? <span>{item?.value?.filter?.poste}</span> : <p className='px-2'>  --  </p> }
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                        {console.log(item.label)}
                                        {item?.value?.filter?.competences?.length>0 ? <span>{item?.value?.filter?.competences?.map((comp)=>(
                                          <ul>
                                            <li>{comp}</li>
                                            
                                          </ul>
                                        ))}</span> : <p className='px-2'>  --  </p> }
                                        
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                      {item?.value?.filter?.expTechniques?.length>0 ? <span>{item?.value?.filter?.expTechniques?.map((expT)=>(
                                          <ul>
                                            <li>{expT}</li>
                                          </ul>
                                        ))} </span> : <p className='px-2'>  --  </p>}
                                        
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                        {item?.value?.filter?.expLogicielles?.length>0 ? <span> {item?.value?.filter?.expLogicielles?.map((expL)=>(
                                            <ul>
                                              <li>{expL}</li>
                                            </ul>
                                          ))}</span> : <p className='px-2'>  --  </p>}
                                      </td>
                                      <td className="px-4 py-4 text-xs text-left text-gray-500 whitespace-nowrap">
                                        {item?.value?.filter?.expMetiers?.length>0 ? <span>{item?.value?.filter?.expMetiers?.map((expM)=>(
                                              <ul>
                                                <li>{expM}</li>{console.log("comppppp" ,expM)}
                                              </ul>
                                            ))}</span> : <p className='px-2'>  --  </p>}
                                      </td>
                                      <td className="px-2 py-4 text-sm whitespace-nowrap">
                                          <button className="text-gray-700 text-center transition-colors duration-200 hover:text-greenTW focus:outline-none"  onClick={() =>handleSuppressionFilterConfirmation(item.value._id)}>
                                            <div className="inline-flex">
                                              <Trash2 size={16} strokeWidth={2} />
                                            </div>
                                            <div>
                                              <span className="text-xs">Supprimer</span>
                                            </div>
                                          </button>
                                      </td>
                                  </tr> 
                                  ))
                                    }
                                </tbody>
                            </table>
                            :
                            <div className='absolute sm:right-[20%] md:right-[30%]'>
                              <img alt="" src="/no-data.png" className='max-w-[60vh]' />
                              <h3>No data found!</h3>
                            </div>
                            }
                        </div>

                        { /*    --------------  Pagination  -----------------      */}

                        <div className="flex justify-center items-center px-2 w-full pb-4">
                        {(numberOfFilters > 10) && 
                          <div className="flex gap-x-2 items-center">
                            {/* Bouton "Next" */}
                            {(offset > 0) && 
                              <button 
                                className="inline-flex items-center h-7 px-1 text-gray-600 gap-x-1 rounded-md shadow border border-gray-300 leading-none py-0 hover:opacity-60" 
                                onClick={() => {handleNextPage("minus")}}
                              >
                                <svg className="w-4" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="15 18 9 12 15 6"></polyline>
                                </svg>
                               
                              </button>
                            }
                            {[...Array(calculMaxPages(numberOfFilters))].map((_, index) => (
                              <button
                                key={index}
                                onClick={() => handlePageChange(index)}
                                className={`px-2 py-1 text-sm rounded-md ${
                                  offset === index ? 'text-blue-500 bg-blue-100/60' : 'text-gray-500 hover:bg-gray-100'
                                }`}
                              >
                                {index + 1}
                              </button>
                            ))}
                            {(offset < calculMaxPages(numberOfFilters)-1) && 
                              <button 
                                className="inline-flex items-center h-7 px-1 text-gray-600 gap-x-1 rounded-md shadow border border-gray-300 leading-none py-0 hover:opacity-60" 
                                onClick={() => {handleNextPage("plus")}}
                              >
                                <svg className="w-4" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="9 18 15 12 9 6"></polyline>
                                </svg>
                              </button>
                            }
                          </div>
                        }
                      </div>

</section>
}
</>
  );
}
  
export default FilterManagement