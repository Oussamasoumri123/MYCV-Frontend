import React, { useLayoutEffect, useState } from 'react'
import CvLeftSide from './CvLeftSide';
import CvRightSide from './CvRightSide'
import { ReactComponent as DownloadIcon } from "./../../assets/SVGs/download.svg"
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import SideBar from '../SideBar';
import { useRequest } from '../../hooks/useRequest';
import FooterBase from '../FooterBase';
import CvStyles from "./CvStyles"
import Loader from "../Loader/Loader"

const PagePreview = () => {
    const profile = useSelector((state) => state.profil)
    const user = useSelector((state) => state.auth.user)
    const [rightSideRatio, setRightSideRatio] = useState(null)
    const location = useLocation()
    const [cvData, setCvData] = useState({ user: null, profile: null })
    useLayoutEffect(() => {
        if (location?.state?.value) {
            const profileData = { ...location.state.value }
            delete profileData.user;
            if (location.state.value.expSignificatives) {
                profileData.expSignificatives = profileData.expSignificatives.map((experience) => ({
                    ...experience,
                    expperiode: {
                        from: new Date(
                            experience.expperiode.from
                        ),
                        to: experience.expperiode.to === "current" ? "current" : new Date(experience.expperiode.to)
                    },
                    projets: experience.projets.map((project) => ({
                        ...project,
                        pjtperiode: {
                            from: new Date(project.pjtperiode.from),
                            to: project.pjtperiode.to === "current" ? "current" : new Date(project.pjtperiode.to)
                        }
                    }))
                }))
            }
            setCvData({ user: location?.state?.value?.user, profile: profileData })
        } else if (user && profile) {
            setCvData({ user, profile })
        }
    }, [location?.state, profile?._id, user?._id])

    const [screenDPI, setScreenDPI] = useState(null)
    useLayoutEffect(() => {
        if (!screenDPI && cvData.profile?._id && cvData.user?._id) {
            const inchElement = document.createElement('div');
            inchElement.style.width = '1in';
            document.body.appendChild(inchElement);
            const DPI = inchElement.offsetWidth;
            document.body.removeChild(inchElement);
            setScreenDPI(DPI)
        }
    }, [cvData.user?._id, cvData.profile?._id])

    const { doRequest: downloadPdfRequest, isLoading } = useRequest({
        url: `/generate-pptr-pdf`,
        method: "post",
        headers: {
            responseType: "blob",
        },
        onSuccess: (data) => {
            const myPdfUrl = URL.createObjectURL(data);
            const link = document.createElement("a");
            link.href = myPdfUrl;
            link.download = `Teamwill CV - ${cvData?.user?.nom} ${cvData?.user?.prenom}-${profile.cvLanguage}.pdf`;
            link.click();
            URL.revokeObjectURL(myPdfUrl);
        },
        onError: (error) => {
            console.error("Error while downloading:", error);
        },
    });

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
    if (!cvData.profile?._id || !cvData.user?._id) return <></>
    return (
        <>
            <button disabled={isLoading} className='fixed bottom-10 w-14 h-14 flex items-center justify-center z-50 right-16 bg-greenTW hover:shadow-lg hover:shadow-greenTW/80 duration-200 hover:-translate-y-2 hover:scale-110 delay-75 rounded-full' onClick={() => send2Puppeteer()}>
                {!isLoading ? (<DownloadIcon className='h-10 w-10 fill-white ' />) : (<Loader size="25px" height="25px" border="4px" color='white' />)}
            </button>
            <div id="pdfPreviewContainer" className='bg-neutral-100 pdfContent overflow-auto font-montserrat'>
                <CvStyles />
                <div style={{
                    height: "210mm",
                    width: "297mm",
                    marginInline: "auto",
                    backgroundColor: "white"
                }} className='flex border border-neutral-300 mb-1' >
                    <div className='w-full h-full flex flex-col'>
                        <div className='h-[25mm] flex items-start justify-between px-3'>
                            <div className='ml-px mt-4'>
                                <p className='text-3xl w-fit font-montserrat-bold text-black'>{(cvData.user?.prenom ? cvData.user?.prenom.charAt(0).toUpperCase() + cvData.user?.prenom.slice(1) : "") + " " + cvData.user?.nom.toUpperCase()}</p>
                              {profile.cvLanguage === 'fr' ? (
                                <p className='text-lg text-neutral-900 mt-1 font-montserrat leading-none'>Consultant {cvData.profile?.grade?.gradeName ? cvData.profile?.grade?.gradeName : ""} - {cvData.profile?.metier?.metierName ? cvData.profile?.metier?.metierName : ""} - {cvData.profile?.experienceYears ? cvData.profile?.experienceYears + " ans d'expériences" : ""}</p>
                              ) : (
                                <p className='text-lg text-neutral-900 mt-1 font-montserrat leading-none'>Consultant {cvData.profile?.grade?.gradeName_en ? cvData.profile?.grade?.gradeName_en : ""} - {cvData.profile?.metier?.metierName_en ? cvData.profile?.metier?.metierName_en : ""} - {cvData.profile?.experienceYears ? cvData.profile?.experienceYears + " years of experience" : ""}</p>
                                )}
                            </div>
                            <img className='w-52 mr-10 mt-5' src="https://i.ibb.co/4RbSfdx/logoTW.png" alt="logo teamwill" />
                        </div>
                        <div className='flex items-start pl-3 pb-2'>
                            <CvLeftSide rightSideRatio={rightSideRatio} user={cvData.user} profile={cvData.profile} screenDPI={screenDPI} cvLanguage={profile.cvLanguage} />
                            <CvRightSide setRightSideRatio={setRightSideRatio} user={cvData.user} profile={cvData.profile} screenDPI={screenDPI} cvLanguage={profile.cvLanguage}/>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}

export const CvUserPreview = () => {

    return <>
        <div className="grid grid-cols-6">
            <div className="col-span-1">
                <SideBar />
            </div>
            <div className="col-span-5 mt-7 bg-[#F8F8F8]">
                <PagePreview />
                <div className='w-[297mm] mx-auto'>
                    <FooterBase />
                </div>
            </div>
        </div>
    </>

}




export default PagePreview