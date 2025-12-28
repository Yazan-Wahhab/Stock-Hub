import React from "react";
import { Navigate } from "react-router-dom";

const Redirect = () => {
    const token = localStorage.getItem("token");
    return token ? (
        <Navigate to={"/home"} replace />
    ) : (
        <Navigate to={"/signin"} replace />
    );
};

export default Redirect;
