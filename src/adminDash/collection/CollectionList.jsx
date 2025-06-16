"use client"

import { useState } from "react"
import { ReactComponent as EditIcon } from "../../assets/SVGs/edit.svg"
import { ReactComponent as DeleteIcon } from "../../assets/SVGs/trash-bold.svg"
import { ReactComponent as Copy } from "../../assets/SVGs/copy.svg"
import { History } from "lucide-react"

const CollectionList = ({ listOfCollections = [], onEdit, onClone, onDelete, setSelectedProfils, isLoading }) => {
  const [showMoreStates, setShowMoreStates] = useState([])
  const [selectedCollections, setSelectedCollections] = useState([])

  // Initialize showMoreStates based on listOfCollections
  useState(() => {
    setShowMoreStates(Array(listOfCollections.length).fill(false))
  }, [listOfCollections])

  const handleShowMoreClick = (index) => {
    const newShowMoreStates = [...showMoreStates]
    newShowMoreStates[index] = !newShowMoreStates[index]
    setShowMoreStates(newShowMoreStates)
  }

  const handleSelectedProfils = () => {
    const users = selectedCollections.flatMap((id) => {
      const collection = listOfCollections.find((c) => c.value?._id === id)
      return (
        collection?.value?.collectionProfils?.map((p) => ({
          email: p.user?.email,
          nom: p.user?.nom,
          prenom: p.user?.prenom,
        })) || []
      )
    })
    console.log(users)
  }

  const handleCheckboxClick = (event) => {
    const { checked, id } = event.target

    setSelectedCollections((prev) => {
      const newSelected = checked ? [...prev, id] : prev.filter((item) => item !== id)

      const selectedProfilsArray = newSelected.map((collectionId) => {
        const collection = listOfCollections.find((c) => c.value?._id === collectionId)
        return {
          id: collectionId,
          name: collection?.value?.collectionName || "Unnamed",
          users:
            collection?.value?.collectionProfils?.map((p) => ({
              email: p.user?.email,
              nom: p.user?.nom,
              prenom: p.user?.prenom,
            })) || [],
        }
      })

      setSelectedProfils(selectedProfilsArray)
      return newSelected
    })
  }

  const handleCheckboxSelectAll = (event) => {
    const { checked } = event.target
    setSelectedCollections(checked ? listOfCollections.map((c) => c.value?._id).filter(Boolean) : [])
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center mt-2 h-[30vh]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sushi-500"></div>
        <span className="ml-2">Chargement des collections...</span>
      </div>
    )
  }

  if (!listOfCollections?.length) {
    return (
      <div className="flex items-center justify-center mt-2 h-[30vh]">
        <p className="text-sm text-neutral-500">No collections found</p>
      </div>
    )
  }

  return (
    <table className="min-w-full bg-white border-collapse border border-white text-sm">
      <thead>
        <tr>
          <th className="p-1 pb-0 text-left md:px-4 border-b border-white">
            <input
              type="checkbox"
              id="selectAll"
              name="selectAll"
              checked={selectedCollections.length === listOfCollections.length}
              onChange={handleCheckboxSelectAll}
              className="h-5 w-5 accent-sushi-500"
            />
          </th>
          <th className="p-1 pl-0 pb-0 text-left md:px-4 border-b border-white">Collection</th>
          <th className="p-1 pl-0 pb-0 text-left md:px-4 border-b border-white">Date</th>
          <th className="p-1 pl-0 pb-0 text-left md:px-4 border-b border-white">Membres de léquipe</th>
          <th className="p-1 pb-0 text-left md:px-4 border-b border-white">Actions</th>
        </tr>
      </thead>
      <tbody>
        {listOfCollections
          .sort((a, b) => new Date(b.value?.createdAt) - new Date(a.value?.createdAt))
          .map((collection, key) => (
            <tr key={collection.value?._id || key} className="odd:bg-chicago-100 hover:bg-chicago-200">
              <td className="p-1 md:px-4 border-x-4 border-y-2 bg-white border-white text-left w-14">
                <input
                  type="checkbox"
                  id={collection.value?._id}
                  name={collection.value?.collectionName}
                  className="h-5 w-5 accent-sushi-500 text-white"
                  checked={selectedCollections.includes(collection.value?._id)}
                  onChange={handleCheckboxClick}
                />
              </td>
              <td className="p-1 md:px-4 border-x-4 border-y-2 border-white text-left w-44">
                {collection.label || "Unnamed Collection"}
              </td>
              <td className="p-1 md:px-4 border-x-4 border-y-2 border-white text-left w-44">
                <div className="flex items-center">
                  <History size={16} strokeWidth={1.4} className="mr-1" />
                  <time className="text-xs text-gray-700">
                    {collection?.value?.createdAt
                      ? new Intl.DateTimeFormat("fr-FR", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "numeric",
                          minute: "numeric",
                        }).format(new Date(collection.value.createdAt))
                      : "N/A"}
                  </time>
                </div>
              </td>
              <td className="p-1 md:px-4 border-x-4 border-y-2 border-white text-left max-w-40">
                <div className="flex justify-between">
                  <div className="flex items-center flex-wrap gap-1 pr-3">
                    {collection?.value?.collectionProfils?.length > 0 ? (
                      <>
                        {collection.value.collectionProfils.slice(0, 3).map((item, index) => (
                          <div
                            key={item?.user?._id || item?.user?.id || index}
                            className="flex items-center px-2 py-1 rounded border border-sushi-300 bg-white hover:bg-sushi-200/70 cursor-pointer"
                          >
                            <span className="text-xs">
                              {item?.user?.prenom
                                ? `${item.user.prenom.charAt(0).toUpperCase()}${item.user.prenom.slice(1)} ${(
                                    item.user.nom || ""
                                  ).toUpperCase()}`
                                : "Nom non disponible"}
                            </span>
                          </div>
                        ))}
                        {collection.value.collectionProfils.length > 3 &&
                          showMoreStates[key] &&
                          collection.value.collectionProfils.slice(3).map((item, index) => (
                            <div
                              key={item?.user?._id || item?.user?.id || index + 3}
                              className="flex items-center px-2 py-1 rounded border border-gray-400 bg-white hover:bg-sushi-200/70"
                            >
                              <span className="text-xs">
                                {item?.user?.prenom
                                  ? `${item.user.prenom.charAt(0).toUpperCase()}${item.user.prenom.slice(1)} ${(
                                      item.user.nom || ""
                                    ).toUpperCase()}`
                                  : "Nom non disponible"}
                              </span>
                            </div>
                          ))}
                      </>
                    ) : (
                      <span className="text-xs text-gray-500 italic">Aucun membre</span>
                    )}
                  </div>
                  {collection?.value?.collectionProfils?.length > 3 && (
                    <button className="text-xs text-blue-500" onClick={() => handleShowMoreClick(key)}>
                      {showMoreStates[key] ? "Voir Moins" : "Voir Plus"}
                    </button>
                  )}
                </div>
              </td>
              <td className="py-1 px-0.5 md:px-4 border-x-4 border-y-2 border-white text-left bg-white w-44">
                <div className="flex items-center gap-x-1 pr-3">
                  <button
                    onClick={() => onEdit(collection?.value)}
                    className="h-9 w-10 flex items-center disabled:cursor-not-allowed justify-center bg-white rounded-md hover:bg-spindle-100 border-2 border-spindle-300 duration-300 group"
                  >
                    <EditIcon className={`h-6 fill-spindle-300 duration-300`} />
                  </button>
                  <button
                    onClick={() => onClone(collection?.value)}
                    className="h-9 w-10 flex items-center disabled:cursor-not-allowed justify-center bg-white rounded-md hover:bg-spindle-100 border-2 border-spindle-300 duration-300 group"
                  >
                    <Copy className={`h-6 fill-spindle-300 duration-300`} />
                  </button>
                  <button
                    onClick={() => onDelete(collection?.value?._id)}
                    className="h-9 w-10 flex items-center justify-center hover:bg-red-50 disabled:cursor-not-allowed rounded-md bg-white border-2 border-red-500 duration-300 group"
                  >
                    <DeleteIcon className={`h-6 fill-red-500 duration-300`} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
      </tbody>
    </table>
  )
}

export default CollectionList
