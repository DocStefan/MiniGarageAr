import "../styles/LoggedInSign.css"
import LoggedInCheck from '../assets/LoggedInCheck.webp'

function LoggedInCheckWelcome({userName}: {userName: string | null | undefined}) {

  return (

    <div className="WelcomeContainer">

       <div className="WelcomeLogoContainer">

          <img src={LoggedInCheck} className="WelcomeLogoPic"></img>

       </div>

       <div className="WelcomeTextContainer">

         <span className="WelcomeTextTittle">¡Sesion iniciada!</span>

         <span className="WelcomeTextSubTittle">Bienvenido a GarageMiniAr, <span className="WelcomeTextSubTittleNAME">{userName?.slice(0, userName.indexOf(" "))}</span></span>

       </div>

    </div>

  )

}

export default LoggedInCheckWelcome