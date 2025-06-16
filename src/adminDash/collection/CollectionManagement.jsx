"use client"

import { useState, useEffect } from "react"
import Swal from "sweetalert2"
import Modal_EditCollection from "./Modal_EditCollection"
import Modal_SendProfilsCollection from "./Modal_SendProfilsCollection"
import CollectionFilter from "./CollectionFilter"
import { ReactComponent as AddIconV2 } from "../../assets/SVGs/addv2.svg"
import { ReactComponent as SendIcon } from "../../assets/SVGs/send.svg"
import { ReactComponent as NotifyIcon } from "../../assets/SVGs/notify.svg"
import CollectionList from "./CollectionList"
import ModalCreateCollection from "./ModalCreateCollection"
import Pagination from "../components/Pagination"
import axios from "../../httpCommon"
import "../shared/DashStyle.css"

const CollectionManagement = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [listOfCollections, setListeOfCollections] = useState([])
  const [paginationData, setPaginationData] = useState(null)
  const [isOpenSendModal, setIsOpenSendModal] = useState(false)
  const [filter, setFilter] = useState({
    nom: "",
    membre: "",
    user_count: "",
    dateCreation: "",
  })
  const [selectedProfils, setSelectedProfils] = useState([])
  const [openCreateCollectionModal, setOpenCreateCollectionModal] = useState(false)
  const [openEditCollectionModal, setOpenEditCollectionModal] = useState(false)
  const [selectedCollection, setSelectedCollection] = useState(null)
  const [error, setError] = useState(null)

  // Function to fetch detailed collection data with populated user info
  const fetchCollectionDetails = async (collectionId) => {
    try {
      console.log("Fetching collection details for ID:", collectionId)
      const response = await axios.get(`/collection/getCollectionById/${collectionId}`)
      console.log("Collection details response:", response.data)
      if (response.data.success) {
        return response.data.collection
      }
      return null
    } catch (err) {
      console.error("Error fetching collection details:", err)
      return null
    }
  }

  const getAllCollections = async (pageNumber = 1, signal) => {
    try {
      setIsLoading(true)
      setError(null)

      // Format the user_count parameter correctly
      const userCount = filter.user_count ? Number.parseInt(filter.user_count) : ""

      // Fixed URL construction - removed extra slash
      const URLQuery = `?page=${pageNumber}&limit=10&nom=${filter.nom}&user_count=${userCount}&membre=${filter.membre}&dateCreation=${filter.dateCreation}`
      console.log("API URL:", `/collection/getAllCollectionsFilterPagination${URLQuery}`)

      const response = await axios.get(`/collection/getAllCollectionsFilterPagination${URLQuery}`, { signal })
      console.log("API Response:", response.data)

      if (response.data && response.data.success) {
        // Updated to match backend response structure
        const collections =
          response.data.collections?.map((element) => ({
            label: element.collectionName || element.COLLECTIONNAME || "Unnamed Collection",
            value: {
              ...element,
              // Normalize field names for Oracle case sensitivity
              _id: element.id || element.ID,
              id: element.id || element.ID, // Keep both for compatibility
              collectionName: element.collectionName || element.COLLECTIONNAME,
              createdAt: element.createdAt || element.CREATEDAT,
              updatedAt: element.updatedAt || element.UPDATEDAT,
              creator_id: element.creator_id || element.CREATOR_ID,
              creator_prenom: element.creator_prenom || element.CREATOR_PRENOM,
              creator_nom: element.creator_nom || element.CREATOR_NOM,
              profile_count: element.profile_count || element.PROFILE_COUNT,
              collectionProfils: element.collectionProfils || [],
            },
          })) || []

        // Get detailed information for each collection
        const collectionsWithDetails = await Promise.all(
          collections.map(async (collectionItem) => {
            // Fetch detailed collection data with populated user info
            const detailedCollection = await fetchCollectionDetails(collectionItem.value._id)

            return {
              ...collectionItem,
              value: {
                ...collectionItem.value,
                // Use the detailed collection data if available
                collectionProfils: detailedCollection?.collectionProfils || [],
                actorsToUse: detailedCollection?.actorsToUse || [],
                actorsToUpdate: detailedCollection?.actorsToUpdate || [],
              },
            }
          }),
        )

        setListeOfCollections(collectionsWithDetails)

        // Updated pagination data structure
        if (response.data.pagination) {
          setPaginationData({
            pagesNumber: response.data.pagination.totalPages || 0,
            currentPage: response.data.pagination.currentPage || pageNumber,
          })
        } else {
          // Fallback for non-paginated responses
          setPaginationData({
            pagesNumber: 1,
            currentPage: 1,
          })
        }
      } else {
        console.warn("Unexpected response structure:", response.data)
        setListeOfCollections([])
        setPaginationData({ pagesNumber: 1, currentPage: 1 })
      }
    } catch (err) {
      if (err.name !== "CanceledError") {
        console.error("Error loading collections:", err)
        console.error("Error response:", err.response?.data)
        setError(`Failed to load collections: ${err.response?.data?.message || err.message}`)
        setListeOfCollections([])
      }
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    const signal = controller.signal
    getAllCollections(1, signal)
    return () => controller.abort()
  }, [filter.nom, filter.membre, filter.user_count, filter.dateCreation])

  const handleSuppressionCollectionConfirmation = async (collectionID) => {
    const result = await Swal.fire({
      html: '<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir supprimer cette collection ? </h1> <br/> <h1 style="font-size: 14px;"> Attention, cette collection sera définitivement supprimée! </h1>',
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#93a84c",
      cancelButtonColor: "#5c5c5c",
      cancelButtonText: "Non, annuler!",
      confirmButtonText: "Oui, supprimer!",
    })

    if (result.isConfirmed) {
      try {
        const response = await axios.delete(`/collection/deleteCollection/${collectionID}`)
        if (response.data.success) {
          setListeOfCollections((prev) => prev.filter((element) => element.value._id !== collectionID))
          Swal.fire({
            html: '<h1 style="font-size: 23px;"> Supprimée </h1>',
            timer: 500,
            timerProgressBar: true,
            showConfirmButton: false,
            icon: "success",
          })
        }
      } catch (err) {
        console.error("Delete error:", err)
        Swal.fire({
          title: "Error!",
          text: `Failed to delete collection: ${err.response?.data?.message || err.message}`,
          icon: "error",
          confirmButtonText: "OK",
        })
      }
    }
  }

  const handleEditingCollection = async (collection) => {
    console.log("Editing collection:", collection)

    // Get the collection ID
    const collectionId = collection._id || collection.id || collection.ID

    if (!collectionId) {
      console.error("No collection ID found:", collection)
      setError("Collection ID manquant")
      return
    }

    // Fetch the latest collection details before editing
    const detailedCollection = await fetchCollectionDetails(collectionId)

    if (detailedCollection) {
      // Normalize the detailed collection data
      const normalizedCollection = {
        ...detailedCollection,
        _id: detailedCollection.id || detailedCollection.ID,
        id: detailedCollection.id || detailedCollection.ID,
        collectionName: detailedCollection.collectionName || detailedCollection.COLLECTIONNAME,
        createdAt: detailedCollection.createdAt || detailedCollection.CREATEDAT,
        updatedAt: detailedCollection.updatedAt || detailedCollection.UPDATEDAT,
      }

      console.log("Setting selected collection:", normalizedCollection)
      setSelectedCollection(normalizedCollection)
    } else {
      // Fallback to the original collection if detailed fetch fails
      const normalizedCollection = {
        ...collection,
        _id: collection._id || collection.id || collection.ID,
        id: collection._id || collection.id || collection.ID,
        collectionName: collection.collectionName || collection.COLLECTIONNAME,
      }

      console.log("Using fallback collection:", normalizedCollection)
      setSelectedCollection(normalizedCollection)
    }

    setOpenEditCollectionModal(true)
  }

  const handleCloneCollection = async (collectionToClone) => {
    try {
      const response = await axios.post(`/collection/cloneCollection`, {
        _id: collectionToClone?._id || collectionToClone?.id || collectionToClone?.ID,
        collectionName: collectionToClone?.collectionName || collectionToClone?.COLLECTIONNAME,
      })

      if (response.data.success) {
        getAllCollections()
        Swal.fire({
          title: "Success!",
          text: "Collection cloned successfully",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        })
      }
    } catch (err) {
      console.error("Clone error:", err)
      Swal.fire({
        title: "Error!",
        text: `Failed to clone collection: ${err.response?.data?.message || err.message}`,
        icon: "error",
        confirmButtonText: "OK",
      })
    }
  }

  const handleSendEmail = async (emailData) => {
    try {
      const response = await axios.post(`/profil/sendEmailWithZip`, emailData)
      if (response.data.success || response.status === 200) {
        Swal.fire({
          html: '<h1 style="font-size: 20px;"> E-mails envoyés ! </h1>',
          timer: 1200,
          timerProgressBar: true,
          showConfirmButton: false,
          icon: "success",
        })
      }
    } catch (err) {
      console.error("Send email error:", err)
      Swal.fire({
        title: "Error!",
        text: `Failed to send emails: ${err.response?.data?.message || err.message}`,
        icon: "error",
        confirmButtonText: "OK",
      })
    }
  }

  const handleOpenSendModal = (collection) => {
    setSelectedCollection(collection)
    setIsOpenSendModal(true)
  }

  const handleNotify = async () => {
    try {
      const usersSet = new Set()
      const userAll = selectedProfils.flatMap((item) => item.users || [])
      const users = userAll.filter((item) => {
        const duplicate = usersSet.has(item.email)
        usersSet.add(item.email)
        return !duplicate
      })

      const result = await Swal.fire({
        html: `<h1 style="font-size: 18px;"> Êtes-vous certain de vouloir notifier <h2>tous les membres des collections </h2> 
          <h3 style="color: #93a84c">selectionnées</h3> pour mettre à jour son profil sur MyCV ? </h1>`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#93a84c",
        cancelButtonColor: "#5c5c5c",
        confirmButtonText: "Oui, Notifier!",
        cancelButtonText: "Non, annuler!",
      })

      if (result.isConfirmed) {
        const response = await axios.post(`/profil/notifyUpdateAllInCollection`, { users })
        if (response.data.success || response.status === 200) {
          Swal.fire({
            html: '<h1 style="font-size: 20px;"> Notification envoyé ! </h1>',
            timer: 1200,
            timerProgressBar: true,
            showConfirmButton: false,
            icon: "success",
          })
        }
      }
    } catch (err) {
      console.error("Notify error:", err)
      Swal.fire({
        html: '<h1 style="font-size: 20px;"> Une erreur s\'est produite ! </h1>',
        timer: 1200,
        timerProgressBar: true,
        showConfirmButton: false,
        icon: "error",
      })
    }
  }

  return (
    <div className="flex-grow w-auto relative">
      <CollectionFilter filter={filter} setFilter={setFilter} />

      <div className="w-full bg-white flex flex-col items-center p-5 my-4 rounded-xl border border-neutral-300">
        <div className="flex items-start w-full justify-between mb-3">
          <h2 className="text-neutral-700 text-lg font-medium tracking-wide">Liste des Collections</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleNotify}
              disabled={selectedProfils.length === 0}
              className="h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 rounded-md text-white flex items-center justify-center"
            >
              <NotifyIcon className="fill-white h-4 w-4" />
              <p>Notifier</p>
            </button>
            <button
              disabled={selectedProfils.length === 0}
              onClick={() => handleOpenSendModal(selectedCollection)}
              className="h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 rounded-md text-white flex items-center justify-center"
            >
              <SendIcon className="fill-white h-4 w-4" />
              <p>Envoyez les CVs</p>
            </button>
            <button
              onClick={() => setOpenCreateCollectionModal(true)}
              className="h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform enabled:hover:shadow-sushi-500/70 bg-sushi-500 rounded-md text-white flex items-center justify-center"
            >
              <AddIconV2 className="fill-white h-4 w-4" />
              <p>Collections</p>
            </button>
          </div>
        </div>

        {error && (
          <div className="w-full text-red-500 text-sm mb-2 p-2 bg-red-50 border border-red-200 rounded">{error}</div>
        )}

        {!isLoading && listOfCollections.length === 0 && !error ? (
          <div className="flex items-center justify-center mt-2 h-[30vh]">
            <p className="text-sm text-neutral-500">Pas encore des collections</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto w-full mt-2 overflow-y-auto">
              <CollectionList
                listOfCollections={listOfCollections}
                onEdit={handleEditingCollection}
                onClone={handleCloneCollection}
                onDelete={handleSuppressionCollectionConfirmation}
                setSelectedProfils={setSelectedProfils}
                isLoading={isLoading}
              />
            </div>
            {paginationData && paginationData.pagesNumber > 1 && (
              <div className="flex w-full items-center justify-end">
                <Pagination paginationData={paginationData} fetchCollections={getAllCollections} />
              </div>
            )}
          </>
        )}
      </div>

      {openCreateCollectionModal && (
        <ModalCreateCollection
          setOpenCreateCollectionModal={setOpenCreateCollectionModal}
          onClose={() => {
            setOpenCreateCollectionModal(false)
            getAllCollections()
          }}
        />
      )}

      {openEditCollectionModal && selectedCollection && (
        <Modal_EditCollection
          onClose={() => {
            setOpenEditCollectionModal(false)
            getAllCollections()
          }}
          setOpenEditCollectionModal={setOpenEditCollectionModal}
          collection={selectedCollection}
        />
      )}

      <Modal_SendProfilsCollection
        isOpen={isOpenSendModal}
        onClose={() => setIsOpenSendModal(false)}
        onSendEmail={handleSendEmail}
        collection={selectedCollection}
        selectedProfils={selectedProfils}
      />
    </div>
  )
}

export default CollectionManagement
