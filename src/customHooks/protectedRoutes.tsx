import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "./authContext";

interface Props {
    allowedRole?: string;
}

function ProtectedRoutes({allowedRole} : Props) {

    const userContext = useContext(AuthContext)

    if (!userContext) return null;

    const {user, role} = userContext

    if (!user) {

        return <Navigate to="/" replace />

    }

    if (allowedRole && role !== allowedRole) {

        return <Navigate to="/" replace />;

    }

    return <Outlet />;

}

export default ProtectedRoutes