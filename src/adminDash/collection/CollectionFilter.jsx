"use client"

import { useEffect, useState } from "react"
import { ReactComponent as ArrowUturnLeft } from "../../assets/SVGs/arrowUturnLeft.svg"
import axios from "../../httpCommon"

const CollectionFilter = ({ setFilter, filter }) => {
  const [listOfProfiles, setListOfProfiles] = useState([])
  const [filteredProfiles, setFilteredProfiles] = useState([])
  const [nameToAdd, setNameToAdd] = useState("")
  const [loadingProfiles, setLoadingProfiles] = useState(false)
  const [error, setError] = useState(null)

  const handleChangeFilter = (event) => {
    const { name, value } = event.target
    setFilter((prev) => ({ ...prev, [name]: value }))
  }

  const resetFilter = () => {
    setFilter({
      nom: "",
      membre: "",
      user_count: "",
      dateCreation: "",
    })
    setNameToAdd("")
    setFilteredProfiles([])
  }

  useEffect(() => {
    const getListOfProfiles = async () => {
      try {
        setLoadingProfiles(true)
        setError(null)
        const response = await axios.get(`/profilesWithName`)
        if (response.data?.profiles) {
          setListOfProfiles(response.data.profiles)
        } else {
          setListOfProfiles([])
        }
      } catch (err) {
        setError("Failed to load profiles")
        console.error("Error loading profiles:", err)
        setListOfProfiles([])
      } finally {
        setLoadingProfiles(false)
      }
    }

    getListOfProfiles()
  }, [])

  const handleSearchChange = (event) => {
    const value = event.target.value
    setNameToAdd(value)

    if (value === "") {
      setFilteredProfiles([])
    } else {
      setLoadingProfiles(true)
      axios
        .get(`/profilesWithName?search=${encodeURIComponent(value)}`)
        .then((response) => {
          setFilteredProfiles(response.data?.profiles || [])
        })
        .catch((err) => {
          setError("Search failed")
          console.error("Search error:", err)
          setFilteredProfiles([])
        })
        .finally(() => setLoadingProfiles(false))
    }
  }

  const handleItemClick = (option) => {
    if (!option?.user?._id && !option?.user?.id) return

    const userId = option.user._id || option.user.id
    const userName = `${option.user.prenom || ""} ${option.user.nom || ""}`.trim()

    setFilter((prev) => ({
      ...prev,
      membre: userId,
    }))
    setNameToAdd(userName)
    setFilteredProfiles([])
  }

  return (
    <div className="w-full bg-white flex flex-col justify-center pt-2 p-5 rounded-xl border border-neutral-300">
      <h2 className="text-lg text-neutral-700 text-start">Recherche</h2>
      {error && <div className="text-red-500 text-sm mb-2 p-2 bg-red-50 border border-red-200 rounded">{error}</div>}

      <div className="flex my-2 flex-wrap w-full items-center gap-3">
        {/* Name filter */}
        <div className="flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]">
          <label htmlFor="nom" className="text-neutral-600 text-sm">
            Nom de Collection
          </label>
          <input
            value={filter.nom || ""}
            onChange={handleChangeFilter}
            type="text"
            name="nom"
            id="nom"
            className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none"
            placeholder="Rechercher par nom de collection"
          />
        </div>

        {/* Member count filter */}
        <div className="flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]">
          <label htmlFor="user_count" className="text-neutral-600 text-sm">
            Nombres de membre
          </label>
          <input
            value={filter.user_count || ""}
            onChange={handleChangeFilter}
            type="number"
            name="user_count"
            id="user_count"
            min="0"
            className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none"
            placeholder="Nombre minimum de membres"
          />
        </div>

        {/* Member search */}
        <div className="flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]">
          <label htmlFor="membre" className="text-neutral-600 text-sm">
            Membre
          </label>
          <div className="relative w-full my-2">
            <div className="relative w-full">
              <input
                type="search"
                className="w-full rounded-md px-3 py-1.5 duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border border-neutral-300 outline-none"
                value={nameToAdd}
                onChange={handleSearchChange}
                name="membre"
                id="membre"
                placeholder="Chercher par un Collaborateur"
                disabled={loadingProfiles}
              />
              {loadingProfiles && (
                <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400"></div>
                </div>
              )}

              {filteredProfiles.length > 0 && (
                <div className="absolute z-10 top-full left-0 w-full max-h-60 overflow-y-auto bg-white rounded-b mt-1 border border-gray-300 shadow-lg">
                  <ul className="py-1">
                    {filteredProfiles.map((profile) => (
                      <li
                        key={profile?.user?._id || profile?.user?.id || Math.random()}
                        onClick={() => handleItemClick(profile)}
                        className="cursor-pointer text-sm px-3 py-2 hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                      >
                        {profile?.user
                          ? `${profile.user.prenom || ""} ${profile.user.nom || ""}`.trim()
                          : "Nom non disponible"}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Date filter */}
        <div className="flex flex-col gap-y-2 w-full md:w-auto md:flex-1 md:max-w-[300px] min-w-[220px]">
          <label htmlFor="dateCreation" className="text-neutral-600 text-sm">
            Date de début
          </label>
          <input
            value={filter.dateCreation || ""}
            onChange={handleChangeFilter}
            type="date"
            name="dateCreation"
            id="dateCreation"
            className="rounded-md px-3 w-full duration-150 delay-75 focus:ring ring-offset-1 ring-sushi-200 border h-10 border-neutral-300 outline-none"
          />
        </div>
      </div>

      <div className="flex w-full items-center mt-4 justify-end gap-2">
        <button
          className="h-9 px-5 disabled:opacity-60 space-x-2 disabled:cursor-not-allowed enabled:hover:-translate-y-1 duration-200 delay-75 enabled:hover:shadow-lg will-change-transform border-2 border-sushi-500 rounded-md text-sushi-500 flex items-center justify-center"
          onClick={resetFilter}
        >
          <ArrowUturnLeft className="h-5 w-5" />
          <p>Réinitialiser</p>
        </button>
      </div>
    </div>
  )
}

export default CollectionFilter
