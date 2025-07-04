"use client"

import { useState, useEffect } from "react"
import Loader from "../shared/Loader"
import { ReactComponent as SearchIcon } from "../../assets/SVGs/search.svg"
import Swal from "sweetalert2"
import axios from "../../httpCommon"

const EquipesEnregistrerFixed = ({ handleClosePopup, isOpen, selectedProfiles }) => {
  const [listOfCollections, setListeOfCollections] = useState([])
  const [isLoadingCollection, setIsLoadingCollection] = useState(false)
  const [filtredListOfCollection, setFiltredListOfCollection] = useState([])
  const [checkedRows, setCheckedRows] = useState([])

  const getAllCollections = async () => {
    try {
      setIsLoadingCollection(true)
      // FIXED: Use the correct backend route
      const responsec = await axios.get("/collection/getAllCollections")
      if (responsec.status === 200) {
        setListeOfCollections(responsec.data.collections)
        setFiltredListOfCollection(responsec.data.collections)
        setIsLoadingCollection(false)
      } else if (responsec.status === 204) {
        setIsLoadingCollection(false)
        // There is no collection
      }
    } catch (err) {
      setIsLoadingCollection(false)
      console.error("Error fetching collections:", err)
      Swal.fire({
        html: '<h1 style="font-size: 18px;">Erreur lors du chargement des équipes</h1>',
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "error",
      })
    }
  }

  useEffect(() => {
    if (isOpen) {
      getAllCollections()
    }
  }, [isOpen])

  const formatDate = (dateObject) => {
    const date = new Date(dateObject)
    // Format the date as DD/MM/YYYY
    const formattedDate =
      date.getUTCDate().toString().padStart(2, "0") +
      "/" +
      (date.getUTCMonth() + 1).toString().padStart(2, "0") +
      "/" +
      date.getUTCFullYear()
    return formattedDate
  }

  const handleSearchCollection = (event) => {
    const searchTerm = event.target.value
    const filtredCollections = listOfCollections.filter((element) => {
      // FIXED: Handle both possible field names from Oracle
      const collectionName = element.collectionName || element.COLLECTIONNAME || ""
      return collectionName.toLowerCase().includes(searchTerm.toLowerCase())
    })
    setFiltredListOfCollection(filtredCollections)
  }

  const handleRowClick = (rowId) => {
    if (checkedRows.includes(rowId)) {
      setCheckedRows(checkedRows.filter((id) => id !== rowId))
    } else {
      setCheckedRows([...checkedRows, rowId])
    }
  }

  const isChecked = (rowId) => {
    return checkedRows.includes(rowId)
  }

  const handleAddProfilsToExistingCollection = async () => {
    if (checkedRows.length === 0) {
      Swal.fire({
        html: '<h1 style="font-size: 18px;">Veuillez sélectionner au moins une équipe</h1>',
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "warning",
      })
      return
    }

    try {
      // FIXED: Use the correct backend route and data format
      const collectionIds = checkedRows.join(",")
      const responsePut = await axios.put(`/collection/updateCollections/${collectionIds}`, {
        selectedProfiles: selectedProfiles,
      })

      if (responsePut.status === 200) {
        Swal.fire({
          html: `<h1 style="font-size: 18px;">Vous avez ajouté de nouveaux profils aux équipes sélectionnées.</h1>`,
          timer: 1800,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: "success",
        })
        // Clear selections after success
        setCheckedRows([])
        handleClosePopup()
      } else {
        Swal.fire({
          html: `<h1 style="font-size: 18px;">Une erreur s'est produite lors de l'ajout des profils aux équipes sélectionnées.</h1>`,
          timer: 1800,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: "error",
        })
      }
    } catch (error) {
      console.error("Error:", error)
      let errorMessage = "Une erreur s'est produite lors de l'ajout des profils aux équipes sélectionnées."

      if (error.response?.status === 404) {
        errorMessage = "Équipe non trouvée."
      } else if (error.response?.status === 400) {
        errorMessage = "Données invalides."
      }

      Swal.fire({
        html: `<h1 style="font-size: 18px;">${errorMessage}</h1>`,
        timer: 1800,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "error",
      })
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg flex flex-col items-center md:h-[600px] overflow-y-auto relative h-screen w-full p-6 md:w-[90%] lg:w-[75%]">
        <div className="w-full mx-auto flex-1">
          <h2 className="text-xl font-bold tracking-wide w-full text-center text-[#303633]">Équipes enregistrées</h2>
          <div className="flex flex-col mt-8 gap-2 flex-wrap justify-center">
            <div className="flex justify-between items-center">
              <div className="flex flex-col w-1/4">
                <div className="flex items-center gap-3">
                  <label htmlFor="numTable" className="text-neutral-500 mb-0.5">
                    Nom d'équipe
                  </label>
                  <SearchIcon />
                </div>
                <input
                  onChange={(e) => {
                    handleSearchCollection(e)
                  }}
                  type="text"
                  name="numTable"
                  id="numTable"
                  className="rounded-md px-3 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none"
                  placeholder="Rechercher une équipe..."
                />
              </div>
            </div>
            <div className="w-full mt-5 overflow-x-auto max-h-[300px]">
              <table className="min-w-full bg-white border-collapse border border-white">
                <thead>
                  <tr>
                    <th className="py-2 text-left text-neutral-700 border-b border-white">Nom de l'équipe</th>
                    <th className="py-2 text-left text-neutral-700 border-b border-white">Nb membre</th>
                    <th className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">
                      Date de création
                    </th>
                    <th className="py-2 text-center text-neutral-700 border-b border-white">Ajouter</th>
                  </tr>
                </thead>
                <tbody>
                  {!isLoadingCollection ? (
                    filtredListOfCollection && filtredListOfCollection.length > 0 ? (
                      filtredListOfCollection.map((element, index) => (
                        <tr key={index} className="even:bg-chicago-100/60 cursor-pointer">
                          <td className="py-2 text-left text-neutral-700 border-b border-white">
                            {/* FIXED: Handle both possible field names from Oracle */}
                            {element?.collectionName || element?.COLLECTIONNAME}
                          </td>
                          <td className="py-2 text-left text-neutral-700 border-b border-white">
                            {/* FIXED: Handle both possible field names and array vs count */}
                            {element?.collectionProfils?.length ||
                              element?.profile_count ||
                              element?.PROFILE_COUNT ||
                              0}
                          </td>
                          <td className="py-2 text-left text-neutral-700 border-b border-white hidden md:table-cell">
                            {/* FIXED: Handle both possible field names from Oracle */}
                            {formatDate(element?.createdAt || element?.CREATEDAT)}
                          </td>
                          <td className="py-2 text-center text-neutral-700 border-b bg-white flex items-center justify-center gap-x-2">
                            <div className="inline-flex items-center">
                              <label
                                className="relative flex items-center p-3 rounded-full cursor-pointer"
                                htmlFor={`check-${index}`}
                              >
                                <input
                                  type="checkbox"
                                  className="before:content[''] peer relative h-7 w-7 cursor-pointer appearance-none rounded-md border border-[#208AAE] transition-all before:absolute before:top-2/4 before:left-2/4 before:block before:h-12 before:w-12 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity checked:border-gray-900 checked:bg-gray-900 checked:before:bg-gray-900 hover:before:opacity-10"
                                  id={`check-${index}`}
                                  checked={isChecked(element._id || element.ID || element.id)}
                                  onChange={() => handleRowClick(element._id || element.ID || element.id)}
                                />
                                <span className="absolute text-white transition-opacity opacity-0 pointer-events-none top-2/4 left-2/4 -translate-y-2/4 -translate-x-2/4 peer-checked:opacity-100">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-3.5 w-3.5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                  >
                                    <path
                                      fillRule="evenodd"
                                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                      clipRule="evenodd"
                                    ></path>
                                  </svg>
                                </span>
                              </label>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="4" className="text-center py-8">
                          <div className="flex flex-col items-center justify-center">
                            <p className="text-gray-500">Aucune équipe trouvée</p>
                          </div>
                        </td>
                      </tr>
                    )
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center py-8">
                        <Loader />
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex items-center justify-end mt-10 gap-x-4 absolute bottom-5 right-10">
            <div className="flex items-end justify-end gap-x-3 relative">
              <button
                onClick={handleClosePopup}
                className="h-10 w-32 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sushi-100 duration-200 delay-75 will-change-transform bg-white rounded-md border-2 border-sushi-500 text-sushi-500 flex items-center justify-center"
              >
                Annuler
              </button>
            </div>
            <div className="flex items-end justify-end gap-x-3 relative">
              <button
                onClick={handleAddProfilsToExistingCollection}
                disabled={checkedRows.length === 0}
                className="h-10 w-32 disabled:opacity-50 disabled:bg-neutral-200 disabled:text-black disabled:border-neutral-400 disabled:cursor-not-allowed hover:bg-sushi-50 hover:text-sushi-500 duration-200 delay-75 will-change-transform bg-sushi-500 rounded-md border-2 border-sushi-500 text-white flex items-center justify-center"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EquipesEnregistrerFixed
