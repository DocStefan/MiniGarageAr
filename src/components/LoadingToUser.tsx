import { AuthContext } from "../customHooks/authContext"
import { useContext } from "react"
import { BarLoader } from "react-spinners";


function LoadingToUser() {

    const userContext = useContext(AuthContext)

    if (!userContext) return null;

    const { user, loading } = userContext

    if (loading) {

        return (

            <div style={{ position: "fixed", width: "100%", height: "100%", top: "0px", left: "0px", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgb(4, 6, 5, 0.8)", zIndex: "1000" }}><BarLoader color="#E60410" width={"50%"} height={"5px"} /></div>

        )
    }

}



export default LoadingToUser