import React from "react";
import { getRoleFromToken } from "../../shared/token/isValidTokenAndRole";
import ModerProfile from "../../widgets/ModerProfile/ModerProfile";
import UserInfo from "../../entites/UserInfo/ui/UserInfo";
import UserProfile from "../../widgets/UserProfile/UserProfile";

const Profile = () => {
  const token = localStorage.getItem("token");
  const role = getRoleFromToken(token);

  if (role === "ROLE_EMPLOYER") {
    return <ModerProfile />;
  }
   if (role === "ROLE_SEEKER") {
    return <UserProfile/>;
  }

  return <div>Нет доступа или неверная роль</div>;
};

export default Profile;