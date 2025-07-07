"use client"

import { useEffect, useState } from "react"
import Grade_NbExperience from "./Grade_NbExperience"
import Grade_Profils from "./Grade_Profils"
import Grade_Poste from "./Grade_Poste"
import Poste_Profil from "./Poste_Profil"
import { formatDistanceToNow, format, subDays } from "date-fns"
import { fr } from "date-fns/locale"
import axios from "../../httpCommon"

const Statistiques = () => {
  const [listOfProfiles, setListOfProfiles] = useState([])
  const [numberOfProfileActive, setNumberOfProfileActive] = useState(0)
  const [numberOfProfileArchive, setNumberOfProfileArchive] = useState(0)
  const [numberOfDistinctGrade, setNumberOfDistinctGrade] = useState(0)
  const [numberOfDistinctProfile, setNumberOfDistinctProfile] = useState(0)
  const [numberOfDistinctMetierTW, setNumberOfDistinctMetierTW] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchProfiles = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.post("/profil/getProfiles")

      console.log("Dashboard API Response:", response.data) // Debug log

      if (response.status === 200 && response.data.success) {
        setListOfProfiles(response.data.profiles || [])
        setNumberOfProfileActive(response.data.NbrProfileActive || 0)
        setNumberOfProfileArchive(response.data.NbrProfileArchive || 0)
        setNumberOfDistinctGrade(response.data.NbrGradeDistinct || 0)
        setNumberOfDistinctProfile(response.data.NbrPosteDistinct || 0)
        setNumberOfDistinctMetierTW(response.data.NbrMetierDistinct || 0)
      } else {
        setListOfProfiles([])
        setError("Failed to fetch profiles data")
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err)
      setError(err.response?.data?.message || "Error loading dashboard data")
      setListOfProfiles([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProfiles()
  }, [])

  if (loading) {
    return (
      <div className="px-5 flex-grow w-auto relative">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500 mx-auto mb-4"></div>
            <p className="text-gray-600">Chargement des statistiques...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="px-5 flex-grow w-auto relative">
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button onClick={fetchProfiles} className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600">
              Réessayer
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-5 flex-grow w-auto relative">
      <div className="grid grid-cols-2 md:grid-cols-5 grid-rows-2 md:grid-rows-1 gap-6 mb-6">
        <div className="flex flex-col flex-wrap gap-1 justify-center pb-5 pt-7 bg-[#E9F6BA] rounded-xl col-span-1">
          <h2 className="flex-1 text-sm text-neutral-700 font-semibold px-5 text-start">Profils actifs</h2>
          <div className="flex flex-row items-center gap-2 px-5">
            <span className="font-bold text-3xl">{numberOfProfileActive}</span>
          </div>
        </div>
        <div className="flex flex-col flex-wrap gap-1 justify-center pb-5 pt-7 bg-[#EFF1E9]/50 rounded-xl col-span-1">
          <h2 className="flex-1 text-sm text-neutral-700 font-semibold px-5 text-start">Profils archivés</h2>
          <div className="flex flex-row items-center gap-2 px-5">
            <span className="font-bold text-3xl">{numberOfProfileArchive}</span>
          </div>
        </div>
        <div className="flex flex-col flex-wrap gap-1 justify-center pb-5 pt-7 bg-[#E9F6BA] rounded-xl col-span-1">
          <h2 className="flex-1 text-sm text-neutral-700 font-semibold px-5 text-start">Grades dans Teamwill</h2>
          <div className="flex flex-row items-center gap-2 px-5">
            <span className="font-bold text-3xl">{numberOfDistinctGrade}</span>
          </div>
        </div>
        <div className="flex flex-col flex-wrap gap-1 justify-center pb-5 pt-7 bg-[#EFF1E9]/50 rounded-xl col-span-1">
          <h2 className="flex-1 text-sm text-neutral-700 font-semibold px-5 text-start">Postes dans Teamwill</h2>
          <div className="flex flex-row items-center gap-2 px-5">
            <span className="font-bold text-3xl">{numberOfDistinctProfile}</span>
          </div>
        </div>
        <div className="flex flex-col flex-wrap gap-1 justify-center pb-5 pt-7 bg-[#E9F6BA] rounded-xl col-span-1">
          <h2 className="flex-1 text-sm text-neutral-700 font-semibold px-5 text-start">Métiers Teamwill Way</h2>
          <div className="flex flex-row items-center gap-2 px-5">
            <span className="font-bold text-3xl">{numberOfDistinctMetierTW}</span>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="grid md:grid-cols-7 gap-4 overflow-x-auto mb-4">
        <div className="p-4 bg-white rounded-lg col-span-5 ">
          <div className=" p-2 text-center ">
            <div>
              <h1 className="text-lg text-start text-black font-semibold mb-3">
                Grade en fonction du nombre de profils
              </h1>
              <Grade_Profils />
            </div>
          </div>
        </div>
        <div className="bg-[#CED6B1]/20 rounded-lg p-4 border-2 border-chicago-100 col-span-2">
          <h2 className="text-chicago-700 font-bold mb-4">Derniers profils enregistrés</h2>
          <ul>
            {listOfProfiles
              .sort((a, b) => new Date(b.user?.createdAt || b.createdAt) - new Date(a.user?.createdAt || a.createdAt))
              .slice(0, 5)
              .map((profile, index) => {
                // Handle both user.createdAt and profile.createdAt
                const createdAt = new Date(profile.user?.createdAt || profile.createdAt)
                const oneWeekAgo = subDays(new Date(), 7)
                const isRecent = createdAt > oneWeekAgo
                const formattedDate = isRecent
                  ? formatDistanceToNow(createdAt, { addSuffix: true, locale: fr })
                  : format(createdAt, "d MMMM yyyy", { locale: fr })

                return (
                  <li key={index} className="flex items-center mb-2">
                    {profile.images ? (
                      <img
                        src={profile.images || "/placeholder.svg"}
                        alt={profile.user?.prenom || "Profile"}
                        className="w-10 h-10 rounded-full mr-4"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full mr-4 bg-chicago-200"></div>
                    )}
                    <div>
                      <p className="text-chicago-700 font-medium text-start">
                        {profile.user?.prenom || ""} {profile.user?.nom || ""}
                      </p>
                      <p className="text-chicago-400 text-sm text-start">{formattedDate}</p>
                    </div>
                  </li>
                )
              })}
          </ul>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-4 overflow-x-auto">
        <div className="p-4 bg-white rounded-lg col-span-2">
          <div className=" p-2">
            <h1 className="text-lg text-start text-black font-semibold mb-3">
              Poste en fonction du nombres de profils
            </h1>
            <Poste_Profil />
          </div>
        </div>
        <div className="p-4 bg-white rounded-lg col-span-2">
          <div className=" p-2">
            <h1 className="text-lg text-start text-black font-semibold mb-3">Poste en fonction du grade</h1>
            <Grade_Poste />
          </div>
        </div>
        <div className="p-4 bg-white rounded-lg col-span-2">
          <div className=" p-2">
            <h1 className="text-lg text-start text-black font-semibold mb-3">
              Grade en fonction du nombre d'années d'expériences
            </h1>
            <Grade_NbExperience />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Statistiques
