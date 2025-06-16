"use client"

import { useState, useEffect } from "react"
import { UserRoundPlus, X, Trash } from "lucide-react"
import axios from "../../httpCommon"

const ModalCreateCollection = ({ setOpenCreateCollectionModal, onClose }) => {
  const [collectionName, setCollectionName] = useState("")
  const [loading, setLoading] = useState(false)
  const [listOfProfiles, setListOfProfiles] = useState([])
  const [filteredProfiles, setFilteredProfiles] = useState([])
  const [listOfProfilesUnderCollection, setListOfProfilesUnderCollection] = useState([])
  const [showAlertForExistingCollab, setShowAlertForExistingCollab] = useState(false)
  const [nameToAdd, setNameToAdd] = useState("")
  const [error, setError] = useState(null)

  const handleCloseModal_withSave = () => {
    setOpenCreateCollectionModal(false)
    onClose()
  }

  const handleCloseModal_withoutSave = () => {
    setOpenCreateCollectionModal(false)
  }

  const handleDeleteItemFromCollabsList = (collaborator) => {
    const updatedList = listOfProfilesUnderCollection.filter(
      (item) => (item.user?._id || item.user?.id) !== (collaborator.user?._id || collaborator.user?.id),
    )
    setListOfProfilesUnderCollection(updatedList)
  }

  useEffect(() => {
    const getListOfProfiles = async () => {
      try {
        const response = await axios.get(`/profilesWithName`)
        if (response.status === 200 && response.data.profiles) {
          setListOfProfiles(response.data.profiles)
        } else {
          setListOfProfiles([])
        }
      } catch (e) {
        console.error("Error loading profiles:", e)
        setError("Erreur interne du serveur")
      }
    }

    getListOfProfiles()
  }, [])

  const handleCreateCollectionConfirmation = async () => {
    if (!collectionName.trim()) {
      setError("Veuillez entrer un nom de collection")
      return
    }

    try {
      setLoading(true)
      setError(null)

      // Extract just the profile IDs from the selected profiles
      const profileIds = listOfProfilesUnderCollection
        .map((profile) => {
          // Check if the profile has a profil_id or id field
          if (profile.id) return profile.id
          if (profile._id) return profile._id
          if (profile.profil_id) return profile.profil_id
          if (profile.PROFIL_ID) return profile.PROFIL_ID

          // If none of the above, try to get from user object
          return profile.user?.id || profile.user?._id || null
        })
        .filter((id) => id !== null) // Remove any null values

      const newCollectionData = {
        collectionName: collectionName.trim(),
        collectionProfils: profileIds,
      }

      console.log("Creating collection with data:", newCollectionData)
      const response = await axios.post("/collection/createCollection", newCollectionData)

      if (response.data.success) {
        console.log("Collection créée avec succès")
        handleCloseModal_withSave()
      } else {
        setError("Erreur lors de la création de la collection !")
      }
    } catch (err) {
      console.error("Create error:", err)
      setError(`Une erreur est survenue: ${err.response?.data?.message || err.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleSearchChange = (event) => {
    const value = event.target.value
    setNameToAdd(value)

    if (value === "") {
      setFilteredProfiles([])
    } else {
      setLoading(true)
      axios
        .get(`/profilesWithName?search=${encodeURIComponent(value)}`)
        .then((response) => {
          setFilteredProfiles(response.data?.profiles || [])
        })
        .catch((err) => {
          console.error("Search error:", err)
          setFilteredProfiles([])
        })
        .finally(() => setLoading(false))
    }
  }

  const handleItemClick = (option) => {
    const optionUserId = option.user?._id || option.user?.id
    const isOptionIncluded = listOfProfilesUnderCollection.some(
      (item) => (item.user?._id || item.user?.id) === optionUserId,
    )

    if (isOptionIncluded) {
      setShowAlertForExistingCollab(true)
      setTimeout(() => {
        setShowAlertForExistingCollab(false)
      }, 1200)
      setNameToAdd("")
      setFilteredProfiles([])
    } else {
      const updatedList = [...listOfProfilesUnderCollection, option]
      setListOfProfilesUnderCollection(updatedList)
      setFilteredProfiles([])
      setNameToAdd("")
    }
  }

  return (
    <>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none bg-black opacity-40"></div>
      <div className="justify-center items-center flex overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none">
        <div className="relative w-1/2 my-6 mx-auto max-w-3xl">
          <div className="border-0 rounded-lg shadow-lg relative flex flex-col w-full bg-white outline-none focus:outline-none">
            <div className="rounded-lg shadow-md bg-white p-4 border-solid border-2 justify-between">
              <div className="flex justify-between mb-2">
                <div className="flex items-center">
                  <UserRoundPlus size={16} strokeWidth={1.4} className="mr-1" />
                  <h1 className="text-center font-semibold text-lg">Créer une Collection</h1>
                </div>
                <div className="flex items-center">
                  <X
                    size={20}
                    strokeWidth={1.5}
                    className="mr-1 cursor-pointer hover:opacity-40"
                    onClick={handleCloseModal_withoutSave}
                  />
                </div>
              </div>
              <hr className="w-full border-gray-300 mb-2" />

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded mb-4">{error}</div>
              )}

              <div className="flex flex-col items-start my-2 px-20">
                <p className="text-sm font-semibold text-grayTW mb-2">Nom de la collection :</p>
                <div className="w-full">
                  <input
                    type="text"
                    value={collectionName}
                    onChange={(e) => setCollectionName(e.target.value)}
                    className="w-full rounded-md px-3 py-1.5 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
                    style={{ overflowWrap: "break-word" }}
                    placeholder="Entrez le nom de la collection"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start justify-start mt-4 px-20">
                <p className="text-sm font-semibold text-grayTW">Membres sélectionnées :</p>
                <div className="relative w-full my-2">
                  <div className="relative w-full">
                    <input
                      type="search"
                      className="w-full rounded-md px-3 py-1.5 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
                      value={nameToAdd}
                      onChange={handleSearchChange}
                      id="Search"
                      placeholder="Ajouter un Collaborateur"
                      disabled={loading}
                    />
                    {loading && (
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
                      </div>
                    )}

                    <div className="absolute z-10 top-full left-0 w-full max-h-60 overflow-y-auto bg-white rounded-b mt-1">
                      {filteredProfiles.length > 0 && (
                        <ul
                          className={`px-2 py-1 rounded border border-gray-400 text-xs focus:outline-none ${filteredProfiles.length > 3 ? "scrollable-list" : ""}`}
                          style={{ overflowY: "auto", overflowX: "hidden" }}
                          role="menu"
                          aria-orientation="vertical"
                          aria-labelledby="menu-button"
                          tabIndex="-1"
                        >
                          {filteredProfiles.map((profile) => (
                            <li
                              key={profile.user?._id || profile.user?.id || Math.random()}
                              onClick={() => handleItemClick(profile)}
                              className="cursor-pointer text-xs px-2 py-1 rounded hover:bg-gray-200"
                            >
                              {profile?.user
                                ? `${profile.user.prenom || ""} ${profile.user.nom || ""}`
                                : "non disponible"}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-x-2 gap-y-1 w-full items-start justify-start bg-sushi-100 rounded-md border-2 border-sushi-100 mt-2 p-2 min-h-[100px]">
                  {listOfProfilesUnderCollection.length === 0 ? (
                    <p className="text-sm text-gray-500 w-full text-center py-4">Aucun membre sélectionné</p>
                  ) : (
                    listOfProfilesUnderCollection.map((item, index) => (
                      <div
                        key={item.user?._id || item.user?.id || index}
                        className="flex items-center px-2 py-1 rounded bg-white border border-chicago-200 hover:bg-greenTW/30"
                      >
                        <span className="text-xs">
                          {(item?.user?.prenom || "").charAt(0).toUpperCase() + (item?.user?.prenom || "").slice(1)}{" "}
                          {(item?.user?.nom || "").toUpperCase()}
                        </span>
                        <Trash
                          size={14}
                          className="mr-0 ml-2 cursor-pointer text-red-400 fill-red-400 hover:opacity-40"
                          onClick={() => handleDeleteItemFromCollabsList(item)}
                        />
                      </div>
                    ))
                  )}
                </div>
                {showAlertForExistingCollab && (
                  <div className="flex flex-wrap justify-center w-full items-start mt-2 mb-1">
                    <div
                      className="flex bg-red-100 border border-red-400 text-xs text-red-700 px-4 py-3 rounded relative"
                      role="alert"
                    >
                      <span className="block sm:inline">Le collaborateur déja existe dans la collection.</span>
                    </div>
                  </div>
                )}
              </div>
              <hr className="w-full border-gray-300 mb-2 mt-4" />
              <div className="flex mt-3 justify-center">
                <button
                  className="bg-gray-200 text-xs text-gray-700 px-4 py-1 rounded mr-2"
                  onClick={handleCloseModal_withoutSave}
                  disabled={loading}
                >
                  Annuler
                </button>
                <button
                  className="bg-greenTW text-xs text-white px-4 py-1 rounded disabled:opacity-50"
                  onClick={handleCreateCollectionConfirmation}
                  disabled={loading || !collectionName.trim()}
                >
                  {loading ? "Création..." : "Créer"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default ModalCreateCollection
