import { Route, Routes } from "react-router-dom";
import React from "react"
import LayoutAdminDash from "./LayoutAdminDash";
import CollectionManagement from "./collection/CollectionManagement";
import FilterManagement from "./filtre/FilterManagement";
import CvsCollabs from "./cvsCollabs/CvsCollaborateurs";
import Statistiques from "./statistiques/Statistiques";
import ParametresProfils from "./parametreProfils/ParametresProfils";
import CvPreview from "../components/CVPreview/CvPreview"
const adminDashRouter = () => {
    return (
        <Routes>
            <Route path='/' exact element={
                <LayoutAdminDash />
            }>  <Route path="" element={<Statistiques />} />
                <Route path="collabscvs" >
                    <Route path="" element={<CvsCollabs />} />
                    <Route path="preview" Component={CvPreview} />
                </Route>
                <Route path="collections" element={<CollectionManagement />} />
                <Route path="filters" element={<FilterManagement />} />
                <Route path="statistics" element={<Statistiques />} />
                <Route path="profilsettings" element={<ParametresProfils />} />
            </Route>
        </Routes>
    )
}

export default adminDashRouter