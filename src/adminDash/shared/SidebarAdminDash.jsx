import { createContext, useContext, useState, useRef, useEffect } from "react";
import { MoreVertical, ChevronsLeft, ChevronsRight, LifeBuoy, Receipt, Boxes, Package, UserCircle, BarChart3, Settings, Filter, Group, Files } from "lucide-react";
import './DashStyle.css'
import { Link } from 'react-router-dom';

const SidebarContext = createContext();

export default function SidebarAdminDash({ children }) {
    const [expanded, setExpanded] = useState(true);
    const sidebarRef = useRef(null);

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setExpanded(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    return (
        <SidebarContext.Provider value={{ expanded }}>
            <aside className="h-screen" ref={sidebarRef}>
                <nav className={`h-full flex flex-col border-r-4 border-greenTW relative lg:py-5  ${expanded ? "bg-white" : "bg-white"} `}
                    style={{ width: expanded ? '182px' : '23px' }}>
                    <div className="ml-1 mt-3 mb-2 flex justify-between items-center">
                        <button
                            onClick={() => setExpanded((curr) => !curr)}
                            className={`p-1.5 rounded-full bg-white absolute top-1 ${expanded ? 'border-2 border-greenTW' : 'border-2 border-greenTW'}`}
                            style={{
                                boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
                                top: expanded ? '6px' : '6px',
                                left: expanded ? '166px' : '7px',
                                zIndex: 5
                            }}
                        >
                            {expanded ? <ChevronsLeft stroke="#1f2937" size={12} /> : <ChevronsRight size={12} />}
                        </button>
                    </div>
                    <SidebarContext.Provider value={{ expanded }}>
                        {expanded && (
                            <ul className="flex-1 px-1 text-sm text-gray-100">
                                <Link to='/dashboard/collabscvs'>
                                    <SidebarItem icon={<Files size={16} strokeWidth={1.5} />} text="CVs des collaborateurs" />
                                </Link>
                                <Link to='/dashboard/statistics'>
                                    <SidebarItem icon={<BarChart3 size={16} strokeWidth={1.5} />} text="Statistiques" />
                                </Link>
                                <Link to='/dashboard/profilsettings'>
                                    <SidebarItem icon={<Settings size={16} strokeWidth={1.5} />} text="Paramètres des profils" />
                                </Link>
                                <hr className='my-3' />
                                <Link to='/dashboard/filters'>
                                    <SidebarItem icon={<Filter size={16} strokeWidth={1.5} />} text="Filtres Enregistrés" />
                                </Link>
                                <Link to='/dashboard/collections'>
                                    <SidebarItem icon={<Group size={16} strokeWidth={1.5} />} text="Collections Enregistrées" />
                                </Link>
                            </ul>
                        )}
                    </SidebarContext.Provider>
                    <div className="p-2 pb-14 flex justify-center items-center relative">
                        <span className="text-gray-600 text-xs"> {expanded ? "© TeamwillGroup. Tous droits réservés." : ""} </span>
                    </div>
                </nav>
            </aside>
        </SidebarContext.Provider>
    );
}

export function SidebarItem({ icon, text, active, alert }) {
    const { expanded } = useContext(SidebarContext);

    return (
        <li className={`
            relative flex items-center py-2 px-2 mt-1
            font-semibold cursor-pointer
            transition-colors groupcom 
            ${active ? "bg-white text-grayTW_max border-black"
                :
                "bg-gray-100/30 text-gray-700 border-hover:border-greenTW hover:bg-gray-100/10 hover:text-greenTW"}
        `}
            style={{
                width: '174px', // Définir la largeur en pixels
                left: expanded ? '0' : '-188px', // Positionner l'élément à gauche ou à droite selon l'état de l'expansion
                transition: 'left 0.5s ease', // Transition horizontale de gauche à droite
            }}
        >
            {icon}
            <span className={`overflow-hidden transition-all text-center text-xs ml-2`}>
                {text}
            </span>
            {alert && (
                <div className={`absolute right-2 w-2 h-2 rounded bg-indigo-400 `} />
            )}
            {!expanded && (
                <div className={`
                    absolute left-full rounded-md px-2 py-1 ml-6
                    bg-indigo-100 text-indigo-800 text-sm
                    invisible opacity-20 -translate-x-3 transition-all
                    group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                `}>
                    {text}
                </div>
            )}
        </li>
    );
}
