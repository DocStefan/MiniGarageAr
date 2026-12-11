import "../styles/LoggedInSign.css"
import LoggedInCheck from '../assets/LoggedInCheck.webp'
import { useState } from "react"

function LoggedInCheckWelcome({userName}: {userName: string | null | undefined}) {

  const [displayManager, setDisplayManager] = useState(true)

  return (

    <>

    {displayManager ? <div className="WelcomeContainer" onAnimationEnd={() => {setDisplayManager(false)}}>

       <div className="WelcomeLogoContainer">

          <img src={LoggedInCheck} className="WelcomeLogoPic"></img>

       </div>

       <div className="WelcomeTextContainer">

         <span className="WelcomeTextTittle">¡Sesión iniciada!</span>

         <span className="WelcomeTextSubTittle">Bienvenido a GarageMiniAr, <span className="WelcomeTextSubTittleNAME">{userName?.split(" ")[0]}</span></span>

       </div>

    </div> : ""}

    </>

  )

}

export default LoggedInCheckWelcome