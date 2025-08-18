import React from "react";
import { Outlet } from "react-router-dom";
import BackgroundImageContainer from "../../../shared/components/Login";


const AuthWrapper = () => {
    return (
         <BackgroundImageContainer>
        <Outlet />
        </BackgroundImageContainer>
    )
}

export default AuthWrapper;
