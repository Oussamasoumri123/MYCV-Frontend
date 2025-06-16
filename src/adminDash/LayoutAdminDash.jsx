import { Outlet } from 'react-router-dom'
import Sidebar from './shared/Sidebar'
import Navbar from './shared/Navbar'
import FooterBase from '../components/FooterBase'

const LayoutAdminDash = () => {
    return <>
        <Navbar />
        <div className="flex min-h-screen bg-[#F8F8F8]">
            <div className="w-full ml-auto md:w-8/12 lg:w-5/6 flex flex-col lg:px-10 px-3 gap-4 mt-5">
                <Sidebar />
                <Outlet />
                <FooterBase />
            </div>
        </div>
    </>

}

export default LayoutAdminDash