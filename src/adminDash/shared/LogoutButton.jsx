
import { ReactComponent as LogoutIcon } from "../../assets/SVGs/logout.svg"
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../Redux/authReducer';
const LogoutButton = ({ isButton = false }) => {
    const auth = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const processLogout = () => {
        dispatch(logout());
    };

    if (isButton)
        return <div role="button" onClick={processLogout} className="px-3 flex w-full">
            <div
                className="flex w-full cursor-pointer px-1 items-center md:hover:bg-white md:hover:text-sushi-400 justify-between text-sushi-500 rounded-lg">
                <p className="flex items-center w-full h-12 rounded">
                    <span className="ml-2 text-sm font-medium whitespace-nowrap ">Se déconnecter</span>
                </p>
            </div>
        </div>
    return (
        <button onClick={processLogout}>
            <LogoutIcon className="text-white w-6 h-6 whitespace-nowrap" />
        </button>
    );
};

export default LogoutButton;
