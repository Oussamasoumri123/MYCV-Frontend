import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import "../../css/home.css";
import { useState } from "react";
import { logout } from "../../Redux/authReducer";
import TextData from '../../static/fr.json';
import { LogOut } from "lucide-react";

function Navbar() {
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const changelogout = () => {
    dispatch(logout());
  };

  const [isNavHidden, setNavHidden] = useState(true);

  const toggleNav = () => {
    setNavHidden(!isNavHidden);
  };

  return (
    <>
        <nav className="flex items-center justify-between lg:px-5 flex-wrap bg-white py-8 w-full">
            <div className="flex items-center flex-shrink-0 text-white mr-6">
                <Link className="navbar-brand me-2" to={TextData.navbar.brand.url}>
                    <img
                    className="w-[140px] lg:w-[150px] lg:absolute lg:top-0 lg:left-0 lg:mt-2 lg:ml-2"
                    src={TextData.navbar.brand.imageSrc}
                    alt={TextData.navbar.brand.imageAlt}
                    loading={TextData.navbar.brand.loading}
                    />
                </Link>
            </div>

            <div className="block lg:hidden">
                <button
                    id="nav-toggle"
                    className="flex items-center px-3 py-2 border rounded text-gray-500 border-gray-600 hover:text-gray-800 hover:border-gray-800"
                    onClick={toggleNav}
                >
                    <svg className="fill-current h-3 w-3" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <title>Menu</title>
                    <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
                    </svg>
                </button>
            </div>

            <div className={`w-full flex-grow lg:flex lg:items-center lg:w-auto ${isNavHidden ? 'hidden' : ''}`} id="nav-content">
            <div className="flex items-center space-x-2 list-reset lg:flex justify-end flex-1 flex-col lg:flex-row">
                <button
                    type="button"
                    className="inline-block lg:bg-gray-800 lg:text-white rounded-full px-4 py-2 mr-2 hover:bg-gray-700 hover:text-white transition-colors absolute top-2 right-3"
                    onClick={changelogout}
                >
                    <span className="flex items-center text-sm" >
                        {TextData.navbar.buttons.logout}
                        <LogOut size={15} className="ml-1" /> 
                    </span>
                </button>
            </div>

            </div>

      </nav>
    </>
  );
}

export default Navbar;
