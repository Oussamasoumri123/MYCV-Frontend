import { Link, useLocation } from "react-router-dom";
import { ReactComponent as IconeAcceuil } from "../assets/SVGs/dashboard.svg"
import { ReactComponent as IconeUsers } from "../assets/SVGs/users.svg"
import { ReactComponent as IconeSetting } from "../assets/SVGs/settings.svg"
import { ReactComponent as IconeCV } from "../assets/SVGs/account-file.svg"

import "../adminDash/shared/Sidebar.css"
import LogoutButton from "../adminDash/shared/LogoutButton";
import {profileActions} from "../Redux/profileReducer";
import {useDispatch, useSelector} from "react-redux";

const SideBar = () => {
  const pathname = useLocation()?.pathname;
  const dispatch = useDispatch();
  const cvLanguage = useSelector((state) => state.profil.cvLanguage);
//  console log the whole profil state
  console.log(useSelector((state) => state.profil));
  
  // Function to toggle the language
  const toggleLanguage = (language) => {
    // Dispatch action to update language in Redux store
    dispatch(profileActions.updateCvLanguage({ value: language }));
  }
  
  return (
    <div id="sideBar"
         className="flex w-full md:w-4/12 lg:w-1/6 md:max-w-screen max-w-[400px] z-20 fixed top-16 left-0 flex-col border-t border-sushi-100 items-center py-4 notActive h-full overflow-x-hidden bg-white text-chicago-700">
      <ul className=" w-full space-y-3 overflow-y-auto overflow-x-hidden md:pt-16">
        {/* Language Toggle Button */}
        <li className="flex flex-col justify-center py-2 px-1">
          cv Language
          <div className="flex items-center divide-x-2 gap-1 rounded-md px-2">
              <div className={`flex items-center gap-2 ${cvLanguage === 'fr' ? 'bg-sushi-400 text-white' : 'hover:bg-sushi-100'} px-4 py-2 rounded-md cursor-pointer border border-sushi-300`}
                   onClick={() => toggleLanguage('fr')}> 
                <img src='/france1.png' alt="French" className="w-6 h-6" />
                <span className="text-sm font-semibold">French</span>
              </div>
            
              <div className={`flex items-center gap-2 ${cvLanguage === 'eng' ? 'bg-sushi-400 text-white' : 'hover:bg-sushi-100'} px-4 py-2 rounded-md cursor-pointer border border-sushi-300`}
                   onClick={() => toggleLanguage('eng')}>
                <img src='/united-states.png' alt="English" className="w-6 h-6" />
                <span className="text-sm font-semibold">English</span>
              </div>
         
          </div>
        </li>

        <li>
          <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
            <summary
              className={`${pathname === "/Profil" || pathname === "/dashboard" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
            >
              <IconeAcceuil className={`${pathname === "/Profil" || pathname === "/dashboard" ? "fill-sushi-400" : "fill-[#8E8D8D]"} relative top-px flex-none w-6 md:group-hover:fill-sushi-400 ml-2`} />
              <Link to={"/Profil"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                <span className={`${pathname === "/Profil" ? "text-sushi-400" : ""} text-sm font-semibold`}>Mon CV</span>
              </Link >
            </summary>
          </details>
        </li>
        <li>
          <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
            <summary
              className={`${pathname === "/Profil/update/info" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
            >
              <IconeCV className={`${pathname === "/Profil/update/info" ? "fill-sushi-400" : "fill-[#8E8D8D]"} relative top-px flex-none w-7 md:group-hover:fill-sushi-400 ml-1.5`} />
              <Link to={"/Profil/update/info"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                <span className={`${pathname === "/Profil/update/info" ? "text-sushi-400" : ""} text-sm font-semibold`}>Informations générales</span>
              </Link >
            </summary>
          </details>
        </li>
        <li>
          <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
            <summary
              className={`${pathname === "/Profil/update/skills" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
            >
              <IconeSetting className={`${pathname === "/Profil/update/skills" ? "fill-sushi-400" : "fill-[#8E8D8D]"} flex-none relative top-px h-5 w-5 md:group-hover:fill-sushi-400 ml-2`} />
              <Link to={"/Profil/update/skills"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                <span className={`${pathname === "/Profil/update/skills" ? "text-sushi-400" : ""} text-sm font-semibold`}>Compétences</span>
              </Link >
            </summary>
          </details>
        </li>
        <li>
          <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
            <summary
              className={`${pathname === "/Profil/update/expertise" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
            >
              <IconeUsers className={`${pathname === "/Profil/update/expertise" ? "fill-sushi-400" : "fill-[#8E8D8D]"} flex-none w-6 h-7 md:group-hover:fill-sushi-400 ml-2`} />
              <Link to={"/Profil/update/expertise"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                <span className={`${pathname === "/Profil/update/expertise" ? "text-sushi-400" : ""} text-sm font-semibold`}>Expertise</span>
              </Link >
            </summary>
          </details>
        </li>
        <li>
          <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
            <summary
              className={`${pathname === "/Profil/update/projects" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
            >
              <IconeUsers className={`${pathname === "/Profil/update/projects" ? "fill-sushi-400" : "fill-[#8E8D8D]"} flex-none w-6 h-7 md:group-hover:fill-sushi-400 ml-2`} />
              <Link to={"/Profil/update/projects"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                <span className={`${pathname === "/Profil/update/projects" ? "text-sushi-400" : ""} text-sm font-semibold`}>Experiences</span>
              </Link >
            </summary>
          </details>
        </li>
        <li className="md:hidden">
          <LogoutButton isButton={true} />
        </li>
      </ul>
    </div >
  );
}
export default SideBar;
