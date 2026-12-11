import "../styles/LoggedOutSign.css"
import LoggedOutCheck from '../assets/LoggedOutCheck.webp'
import { useState } from "react"

function LoggedOutCheckGoodbye({ userName }: { userName: string | null | undefined }) {

  const [displayManager, setDisplayManager] = useState(true)

  return (

    <>

      {displayManager ? <div className="GoodbyeContainer" onAnimationEnd={() => { setDisplayManager(false) }}>

        <div className="GoodbyeLogoContainer">

          <img src={LoggedOutCheck} className="GoodbyeLogoPic"></img>

        </div>

        <div className="GoodbyeTextContainer">

          <span className="GoodbyeTextTittle">¡Sesión cerrada!</span>

          <span className="GoodbyeTextSubTittle">Vuelve pronto, <span className="GoodbyeTextSubTittleNAME">{userName?.split(" ")[0]}</span></span>

        </div>

      </div> : ""}

    </>
  )

}

export default LoggedOutCheckGoodbye