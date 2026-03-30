import React from "react";
import Header from "../../widgets/Header/Header";
import PendingEmployesList from "../../features/PendingEmployes/ui/PendingEmployesList";
import AdminUsersList from "../../features/AdminSeekerList/ui/AdminUserList";
import AdminEmployersBase from "../../features/AdminGetAllEmployers/ui/AdminGetAllEmployers";
import CreateCuratorForm from "../../features/AdminCreateModeratorForm/AdminCreateModeratorForm";




const Admin = () =>{
    return(
        <div>
            <Header/>
            <PendingEmployesList/>
            <AdminUsersList/>
            <AdminEmployersBase/>
            <CreateCuratorForm/>
        </div>
    )
}

export default Admin