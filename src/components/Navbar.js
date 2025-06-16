import {useDispatch, useSelector} from "react-redux";
import {Link} from "react-router-dom";
import "../css/home.css";
import {useState} from "react";
import {logout} from "../Redux/authReducer";
import TextData from '../static/fr.json';
import {ReactComponent as LogoutIcon} from "../assets/SVGs/logout.svg";
import account from "../assets/account.png";

import { ReactComponent as UserIcon } from "../assets/SVGs/account.svg"
import LanguageSwitcher from "./LanguageSwitcher";
/**
 * @author Oussama EL BENNEY
 * responsive navbar
 */
function Navbar() {
  const auth = useSelector((state) => state.auth);
  const profile = useSelector((state) => state.profil);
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
      <header
        className="bg-white text-black top-0 z-10 sticky p-4 h-16 flex justify-between items-center border-b-[3px] border-sushi-300 shadow-md">
        {/*<nav className="flex items-center justify-between lg:px-28 flex-wrap bg-gray-50 p-6 py-3 w-full">*/}
        <div className="flex items-center flex-shrink-0 text-white mr-6">
          <Link className="navbar-brand me-2" to={TextData.navbar.brand.url}>
            <img
              className="md:w-[180px] w-[150px]"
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
              <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z"/>
            </svg>
          </button>
        </div>

        <div className={`w-full flex-grow lg:flex lg:items-center lg:w-auto ${isNavHidden ? 'hidden' : ''}`}
             id="nav-content">
          {/*language selector*/}
          <div className="flex items-center space-x-2 list-reset lg:flex justify-end flex-1 flex-col  lg:flex-row">
            <LanguageSwitcher />
          {auth.isAuth ? (
            <>
              {/*<Link to="/Profil">*/}
              {/*  <button*/}
              {/*    type="button"*/}
              {/*    className=" inline-block lg:border lg:border-gray-800 text-gray-800 rounded-full px-4 py-2 mr-2 hover:bg-gray-800 hover:text-white transition-colors"*/}
              {/*  >*/}
              {/*    {TextData.navbar.buttons.profil}*/}
              {/*  </button>*/}
              {/*</Link>*/}
              <Link to="/Profil">
                <button
                  type="button"
                  className=" inline-block bg-[#CED6B1] text-white rounded px-4 py-2 mr-2 transition-colors"
                >
                  {auth.user.type} : {auth.user.prenom} <span className="uppercase">{auth.user.nom}</span>
                </button>
              </Link>
              {/*image of the user*/}
{/*<<<<<<< HEAD*/}
              {profile.images ? (
                <Link to="/Profil">
                  <img
                    className="w-10 h-10 rounded mr-2"
                    src={profile.images}
                    alt="profile"
                  />
                </Link>) : (
                <li className='items-center md:flex hidden justify-center bg-[#CED6B1] rounded-md p-1.5'>
                  <Link to="/Profil">
                    <img
                      className="w-7 h-7 rounded "
                      src={account}
                      alt="profile"
                    />
                  </Link>
                </li>
              )}
              <li className='items-center md:flex hidden justify-center bg-[#CED6B1] rounded-md p-2'>
                <button onClick={changelogout}>
                  <LogoutIcon className="text-white w-6 h-6 whitespace-nowrap"/>
{/*=======*/}
{/*              <Link to="/Profil">*/}
{/*                {profile.images ? <img*/}
{/*                  className="w-10 h-10 rounded mr-2"*/}
{/*                  src={profile.images}*/}
{/*                  alt="profile"*/}
{/*                /> : <div className="bg-[#CED6B1] w-10 h-10 rounded mr-2 flex items-center justify-center">*/}
{/*                  <UserIcon className="fill-white w-7" />*/}
{/*                </div>}*/}
{/*              </Link>*/}
{/*              <li className='items-center md:flex hidden justify-center bg-[#CED6B1] rounded-md p-2'>*/}
{/*                <button onClick={changelogout}>*/}
{/*                  <LogoutIcon className="text-white w-6 h-6 whitespace-nowrap" />*/}
{/*>>>>>>> a7b28299bf17bbd72e6bd4c48ff78efe43e71d2b*/}
                </button>
              </li>
              {/*<button*/}
              {/*  type="button"*/}
              {/*  className=" inline-block lg:bg-gray-800 lg:text-white rounded-full px-4 py-2 hover:bg-gray-700 hover:text-white transition-colors"*/}
              {/*  onClick={changelogout}*/}
              {/*>*/}
              {/*  {TextData.navbar.buttons.logout}*/}
              {/*</button>*/}
            </>
          ) : (
            <>
              <Link to="/auth/Signup">
                <button
                  type="button"
                  className="inline-block lg:border lg:border-gray-800 text-gray-800 rounded-full px-4 py-2 mr-2 hover:bg-gray-800 hover:text-white transition-colors"
                >
                  {TextData.navbar.buttons.signup}
                </button>
              </Link>
              <Link to="/auth/Signin">
                <button
                  type="button"
                  className=" inline-block lg:bg-gray-800 lg:text-white  rounded-full px-4 py-2 hover:bg-gray-700 hover:text-white transition-colors"
                >
                  {TextData.navbar.buttons.signin}
                </button>
              </Link>
            </>
          )}
            </div>
        </div>
        {/*</nav>*/}
      </header>
    </>
  );
}

export default Navbar;
