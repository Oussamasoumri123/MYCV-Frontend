import { Link, useLocation } from "react-router-dom";
import { ReactComponent as IconeAcceuil } from "../../assets/SVGs/dashboard.svg"
import { ReactComponent as IconeUsers } from "../../assets/SVGs/users.svg"
import { ReactComponent as IconeSetting } from "../../assets/SVGs/settings.svg"
import { ReactComponent as IconeCV } from "../../assets/SVGs/account-file.svg"
import LogoutButton from "./LogoutButton";
import "./Sidebar.css"

const SideBar = () => {
    const pathname = useLocation()?.pathname;

    return (
        <div id="sideBar"
            className="flex w-full md:w-4/12 lg:w-1/6 md:max-w-screen max-w-[400px] z-20 fixed top-16 left-0 flex-col border-t border-sushi-100 items-center py-4 notActive h-full overflow-x-hidden bg-white text-chicago-700">
            <ul className=" w-full space-y-3 overflow-y-auto overflow-x-hidden md:pt-16">
                <li>
                    <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
                        <summary
                            className={`${pathname === "/dashboard/statistics" || pathname === "/dashboard" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
                        >
                            <IconeAcceuil className={`${pathname === "/dashboard/statistics" || pathname === "/dashboard" ? "fill-sushi-400" : "fill-[#8E8D8D]"} relative top-px flex-none w-6 md:group-hover:fill-sushi-400 ml-2`} />
                            <Link to={"/dashboard/statistics"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                                <span className={`${pathname === "/dashboard/statistics" || pathname === "/dashboard" ? "text-sushi-400" : ""} text-sm font-semibold`}>Dashboard</span>
                            </Link >
                        </summary>
                    </details>
                </li>
                <li>
                    <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
                        <summary
                            className={`${pathname === "/dashboard/collabscvs" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
                        >
                            <IconeCV className={`${pathname === "/dashboard/collabscvs" ? "fill-sushi-400" : "fill-[#8E8D8D]"} relative top-px flex-none w-7 md:group-hover:fill-sushi-400 ml-1.5`} />
                            <Link to={"/dashboard/collabscvs"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                                <span className={`${pathname === "/dashboard/collabscvs" ? "text-sushi-400" : ""} text-sm font-semibold`}>CVs des collaborateurs</span>
                            </Link >
                        </summary>
                    </details>
                </li>
                <li>
                    <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
                        <summary
                            className={`${pathname === "/dashboard/profilsettings" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
                        >
                            <IconeSetting className={`${pathname === "/dashboard/profilsettings" ? "fill-sushi-400" : "fill-[#8E8D8D]"} flex-none relative top-px h-5 w-5 md:group-hover:fill-sushi-400 ml-2`} />
                            <Link to={"/dashboard/profilsettings"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                                <span className={`${pathname === "/dashboard/profilsettings" ? "text-sushi-400" : ""} text-sm font-semibold`}>Paramètres des profils</span>
                            </Link >
                        </summary>
                    </details>
                </li>
                <li>
                    <details className={` group [&_summary::-webkit-details-marker]:hidden`}>
                        <summary
                            className={`${pathname === "/dashboard/collections" ? "before:content-[''] before:absolute before:right-0 before:w-2 before:bg-sushi-400 before:top-0 before:bottom-0" : ""} group relative flex gap-x-2.5 cursor-pointer px-4 items-center md:hover:bg-white justify-between rounded-lg`}
                        >
                            <IconeUsers className={`${pathname === "/dashboard/collections" ? "fill-sushi-400" : "fill-[#8E8D8D]"} flex-none w-6 h-7 md:group-hover:fill-sushi-400 ml-2`} />
                            <Link to={"/dashboard/collections"} className="flex items-center md:group-hover:text-sushi-400 w-full h-12 rounded">
                                <span className={`${pathname === "/dashboard/collections" ? "text-sushi-400" : ""} text-sm font-semibold`}>Equipes</span>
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