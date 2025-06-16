import { Link } from 'react-router-dom';
import LogoutButton from "./LogoutButton";
import Burger from './Burger';
import logo from "../../assets/tw_logo.png";
const Navbar = () => {

    return (
        <header className="bg-white text-black top-0 z-10 sticky p-4 h-16 flex justify-between items-center border-b-[3px] border-sushi-300 shadow-md">
            <div className='flex items-center space-x-2'>
                <Link className="flex items-center gap-x-1 cursor-pointer" to="/dashboard">
                    <img src={logo} alt="logo" width={40} height={40} />
                    <p className="text-xl font-bold text-chicago-700">MyCV</p>
                </Link>
            </div>
            <nav>
                <ul className="flex space-x-4 items-center">
                    <li className="hidden md:block bg-sushi-300 rounded-md py-2 px-2">
                        <p className="text-white font-semibold">Admin</p>
                    </li>
                    <li className='items-center md:flex hidden justify-center bg-sushi-300 rounded-md p-2'>
                        <LogoutButton />
                    </li>
                    <li className='md:hidden'>
                        <Burger />
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;