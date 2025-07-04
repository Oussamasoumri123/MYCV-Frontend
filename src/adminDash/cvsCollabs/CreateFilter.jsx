"use client"

import { useState, useEffect, useRef } from "react"
import axios from "../../httpCommon"
import Swal from "sweetalert2"

const CreateFilterFixed = ({ handleClosePopup, onSaveFilter, isOpen, currentFilterData }) => {
  const [filterName, setFilterName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const hasSubmittedRef = useRef(false) // Track if we've already submitted

  useEffect(() => {
    if (!isOpen) {
      setFilterName("")
      hasSubmittedRef.current = false // Reset on close
    } else {
      hasSubmittedRef.current = false // Reset on open
    }
  }, [isOpen])

  const handleSaveFilter = async () => {
    // Prevent multiple calls
    if (isLoading || hasSubmittedRef.current) {
      console.log("Already submitting or submitted, ignoring call")
      return
    }

    if (!filterName.trim()) {
      Swal.fire({
        html: '<h1 style="font-size: 18px;">Le nom du filtre est requis</h1>',
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "warning",
      })
      return
    }

    setIsLoading(true)
    hasSubmittedRef.current = true

    try {
      console.log("Submitting filter:", {
        filterName: filterName.trim(),
        currentFilterData,
      })

      // FIXED: Use correct API endpoint and data structure
      const response = await axios.post("/filter/create", {
        filterName: filterName.trim(),
        filterData: currentFilterData || {},
      })

      console.log("Filter creation response:", response.data)

      // FIXED: Check for success in response (201 status for creation)
      if (response.status === 201 && response.data.success) {
        Swal.fire({
          html: '<h1 style="font-size: 18px;">Filtre enregistré avec succès!</h1>',
          timer: 1500,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: "success",
        })

        // Call the parent callback if provided
        if (onSaveFilter) {
          onSaveFilter(response.data.filter)
        }

        handleClosePopup()
      } else {
        throw new Error("Unexpected response format")
      }
    } catch (error) {
      console.error("Error saving filter:", error)

      // FIXED: Better error handling
      let errorMessage = "Erreur lors de l'enregistrement du filtre"

      if (error.response?.status === 409) {
        errorMessage = "Un filtre avec ce nom existe déjà"
      } else if (error.response?.status === 400) {
        errorMessage = "Données du filtre invalides"
      }

      Swal.fire({
        html: `<h1 style="font-size: 18px;">${errorMessage}</h1>`,
        timer: 1500,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "error",
      })
    } finally {
      setIsLoading(false)
      // Don't reset hasSubmittedRef here - let it stay true until modal closes
    }
  }

  // Prevent form submission on Enter key
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      handleSaveFilter()
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg max-h-[300] flex flex-col items-center overflow-y-auto relative h-screen md:h-auto w-full p-6 md:w-1/2">
        <div className="w-full mx-auto flex-1">
          <h2 className="text-xl font-bold tracking-wide w-full text-center text-[#303633]">
            Enregistrer nouveau filtre
          </h2>
          <div className="flex flex-col mt-8 gap-2 flex-wrap justify-center">
            <div className="flex justify-between items-center">
              <div className="flex flex-col w-full px-6">
                <label htmlFor="filterName" className="text-neutral-500 mb-0.5">
                  Nom de filtre<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="filterName"
                  id="filterName"
                  className="rounded-md px-3 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none"
                  value={filterName}
                  onChange={(e) => setFilterName(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Entrez le nom du filtre..."
                  disabled={isLoading}
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end mt-10 gap-x-4">
            <div className="flex items-end justify-end gap-x-3 relative">
              <button
                onClick={handleClosePopup}
                type="button"
                disabled={isLoading}
                className="h-10 w-32 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-sushi-100 duration-200 delay-75 will-change-transform bg-white rounded-md border-2 border-sushi-500 text-sushi-500 flex items-center justify-center"
              >
                Annuler
              </button>
            </div>
            <div className="flex items-end justify-end gap-x-3 relative">
              <button
                type="button"
                onClick={handleSaveFilter}
                disabled={!filterName.trim() || isLoading || hasSubmittedRef.current}
                className={`${
                  !filterName.trim() || isLoading || hasSubmittedRef.current
                    ? "bg-gray-300 cursor-not-allowed text-gray-500"
                    : "hover:bg-sushi-50 hover:text-sushi-500 bg-sushi-500 border-sushi-500 text-white"
                } h-10 w-32 duration-200 delay-75 will-change-transform rounded-md border-2 flex items-center justify-center`}
              >
                {isLoading ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreateFilterFixed
