"use client"

import { useLayoutEffect, useState } from "react"
import CvLeftSide from "./CvLeftSide"
import CvRightSide from "./CvRightSide"
import { ReactComponent as DownloadIcon } from "./../../assets/SVGs/download.svg"
import { useSelector } from "react-redux"
import { useLocation } from "react-router-dom"
import SideBar from "../SideBar"
import { useRequest } from "../../hooks/useRequest"
import FooterBase from "../FooterBase"
import CvStyles from "./CvStyles"
import Loader from "../Loader/Loader"

const PagePreview = () => {
  const profile = useSelector((state) => state.profil)
  const user = useSelector((state) => state.auth.user)
  const [rightSideRatio, setRightSideRatio] = useState(null)
  const location = useLocation()
  const [cvData, setCvData] = useState({ user: null, profile: null })

  useLayoutEffect(() => {
    console.log("Location state:", location?.state) // Debug log

    // FIXED: Handle both old MongoDB structure and new Oracle structure
    if (location?.state) {
      let profileData, userData

      // Check if it's the old structure (location.state.value) or new structure (location.state directly)
      if (location.state.value) {
        // New Oracle structure from CvsCollaborateurs
        profileData = { ...location.state.value }
        userData = profileData.user
        delete profileData.user
      } else if (location.state.label && location.state.value) {
        // New Oracle structure from CvsCollaborateurs
        profileData = { ...location.state.value }
        userData = profileData.user
        delete profileData.user
      } else {
        // Direct profile object
        profileData = { ...location.state }
        userData = profileData.user
        delete profileData.user
      }

      console.log("Profile data:", profileData) // Debug log
      console.log("User data:", userData) // Debug log

      // FIXED: Ensure user has _id field - use email as fallback identifier
      if (userData && !userData._id) {
        // Create a temporary _id from email or use a placeholder
        userData._id = userData.email || userData.id || "temp-user-id"
      }

      // Process expSignificatives dates if they exist
      if (profileData.expSignificatives && Array.isArray(profileData.expSignificatives)) {
        profileData.expSignificatives = profileData.expSignificatives.map((experience) => ({
          ...experience,
          expperiode: {
            from: new Date(experience.expperiode?.from || Date.now()),
            to: experience.expperiode?.to === "current" ? "current" : new Date(experience.expperiode?.to || Date.now()),
          },
          projets:
            experience.projets?.map((project) => ({
              ...project,
              pjtperiode: {
                from: new Date(project.pjtperiode?.from || Date.now()),
                to: project.pjtperiode?.to === "current" ? "current" : new Date(project.pjtperiode?.to || Date.now()),
              },
            })) || [],
        }))
      }

      // Process expSignificatives_en dates if they exist
      if (profileData.expSignificatives_en && Array.isArray(profileData.expSignificatives_en)) {
        profileData.expSignificatives_en = profileData.expSignificatives_en.map((experience) => ({
          ...experience,
          expperiode: {
            from: new Date(experience.expperiode?.from || Date.now()),
            to: experience.expperiode?.to === "current" ? "current" : new Date(experience.expperiode?.to || Date.now()),
          },
          projets:
            experience.projets?.map((project) => ({
              ...project,
              pjtperiode: {
                from: new Date(project.pjtperiode?.from || Date.now()),
                to: project.pjtperiode?.to === "current" ? "current" : new Date(project.pjtperiode?.to || Date.now()),
              },
            })) || [],
        }))
      }

      console.log("Final userData with _id:", userData) // Debug log
      console.log("Final profileData with _id:", profileData) // Debug log

      setCvData({ user: userData, profile: profileData })
    } else if (user && profile) {
      setCvData({ user, profile })
    }
  }, [location?.state])

  const [screenDPI, setScreenDPI] = useState(null)
  useLayoutEffect(() => {
    // FIXED: Check for user and profile existence more reliably
    if (!screenDPI && cvData.profile?._id && cvData.user && (cvData.user._id || cvData.user.email)) {
      const inchElement = document.createElement("div")
      inchElement.style.width = "1in"
      document.body.appendChild(inchElement)
      const DPI = inchElement.offsetWidth
      document.body.removeChild(inchElement)
      setScreenDPI(DPI)
    }
  }, [cvData])

  const { doRequest: downloadPdfRequest, isLoading } = useRequest({
    url: `/generate-pptr-pdf`,
    method: "post",
    headers: {
      responseType: "blob",
    },
    onSuccess: (data) => {
      const myPdfUrl = URL.createObjectURL(data)
      const link = document.createElement("a")
      link.href = myPdfUrl
      link.download = `Teamwill CV - ${cvData?.user?.nom} ${cvData?.user?.prenom}-${cvData?.profile?.cvLanguage || "fr"}.pdf`
      link.click()
      URL.revokeObjectURL(myPdfUrl)
    },
    onError: (error) => {
      console.error("Error while downloading:", error)
    },
  })

  const send2Puppeteer = async () => {
    const content = document.getElementById("pdfPreviewContainer")
    const completContent = `
        <html>
            <head>
                <script src="https://cdn.tailwindcss.com"></script>
            </head>
            <body>
                ${content.innerHTML}
            </body>
        </html>
        `
    downloadPdfRequest({ htmlContent: completContent })
  }

  // Debug: Show what data we have
  console.log("Final cvData:", cvData)

  // FIXED: More flexible check for user and profile data
  if (!cvData.profile?._id || !cvData.user || (!cvData.user._id && !cvData.user.email)) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Aucune donnée de profil disponible</p>
          <p className="text-sm text-gray-400">
            Profile ID: {cvData.profile?._id || "Non défini"}
            <br />
            User ID: {cvData.user?._id || cvData.user?.email || "Non défini"}
            <br />
            User exists: {cvData.user ? "Oui" : "Non"}
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <button
        disabled={isLoading}
        className="fixed bottom-10 w-14 h-14 flex items-center justify-center z-50 right-16 bg-greenTW hover:shadow-lg hover:shadow-greenTW/80 duration-200 hover:-translate-y-2 hover:scale-110 delay-75 rounded-full"
        onClick={() => send2Puppeteer()}
      >
        {!isLoading ? (
          <DownloadIcon className="h-10 w-10 fill-white " />
        ) : (
          <Loader size="25px" height="25px" border="4px" color="white" />
        )}
      </button>
      <div id="pdfPreviewContainer" className="bg-neutral-100 pdfContent overflow-auto font-montserrat">
        <CvStyles />
        <div
          style={{
            height: "210mm",
            width: "297mm",
            marginInline: "auto",
            backgroundColor: "white",
          }}
          className="flex border border-neutral-300 mb-1"
        >
          <div className="w-full h-full flex flex-col">
            <div className="h-[25mm] flex items-start justify-between px-3">
              <div className="ml-px mt-4">
                <p className="text-3xl w-fit font-montserrat-bold text-black">
                  {(cvData.user?.prenom
                    ? cvData.user?.prenom.charAt(0).toUpperCase() + cvData.user?.prenom.slice(1)
                    : "") +
                    " " +
                    (cvData.user?.nom || "").toUpperCase()}
                </p>
                {(cvData.profile?.cvLanguage || "fr") === "fr" ? (
                  <p className="text-lg text-neutral-900 mt-1 font-montserrat leading-none">
                    Consultant {cvData.profile?.grade?.gradeName ? cvData.profile?.grade?.gradeName : ""} -{" "}
                    {cvData.profile?.metier?.metierName ? cvData.profile?.metier?.metierName : ""} -{" "}
                    {cvData.profile?.experienceYears ? cvData.profile?.experienceYears + " ans d'expériences" : ""}
                  </p>
                ) : (
                  <p className="text-lg text-neutral-900 mt-1 font-montserrat leading-none">
                    Consultant {cvData.profile?.grade?.gradeName_en ? cvData.profile?.grade?.gradeName_en : ""} -{" "}
                    {cvData.profile?.metier?.metierName_en ? cvData.profile?.metier?.metierName_en : ""} -{" "}
                    {cvData.profile?.experienceYears ? cvData.profile?.experienceYears + " years of experience" : ""}
                  </p>
                )}
              </div>
              <img className="w-52 mr-10 mt-5" src="https://i.ibb.co/4RbSfdx/logoTW.png" alt="logo teamwill" />
            </div>
            <div className="flex items-start pl-3 pb-2">
              <CvLeftSide
                rightSideRatio={rightSideRatio}
                user={cvData.user}
                profile={cvData.profile}
                screenDPI={screenDPI}
                cvLanguage={cvData.profile?.cvLanguage || "fr"}
              />
              <CvRightSide
                setRightSideRatio={setRightSideRatio}
                user={cvData.user}
                profile={cvData.profile}
                screenDPI={screenDPI}
                cvLanguage={cvData.profile?.cvLanguage || "fr"}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export const CvUserPreview = () => {
  return (
    <>
      <div className="grid grid-cols-6">
        <div className="col-span-1">
          <SideBar />
        </div>
        <div className="col-span-5 mt-7 bg-[#F8F8F8]">
          <PagePreview />
          <div className="w-[297mm] mx-auto">
            <FooterBase />
          </div>
        </div>
      </div>
    </>
  )
}

export default PagePreview
