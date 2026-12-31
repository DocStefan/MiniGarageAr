// import React from 'react'
import { useState, useRef, useEffect, useContext, Fragment} from "react"
import "../styles/NavBarStyle.css"
import LogoMiniGarageAr from '../assets/LogoMiniGarageAr.webp'
import home from '../assets/home.webp'
import info from '../assets/info.webp'
import instagram from '../assets/instagram.webp'
import transport from '../assets/transport.webp'
import { useLocation, useNavigate } from "react-router-dom"
import userPic from '../assets/user.webp'
import userPicActive from '../assets/user_Active.webp'
import cartNav from '../assets/cartNav.webp'
import cartNavPicActive from '../assets/cartNav_active.webp'
import favorite from '../assets/favorite.webp'
import favoriteActive from '../assets/favorite_active.webp'

import { auth } from "../config/firebase";
import { signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'

import { AuthContext } from "../customHooks/authContext"

import { BarLoader } from "react-spinners";

import LoggedInCheckWelcome from "./LoggedInCheckWelcome"
import LoggedOutCheckGoodbye from "./LoggedOutCheckGoodbye"



function NavBar() {

  interface navOptions {

    logo: string,
    text: string,
    active?: boolean,
    route?: string,
    link?: string 

  }

  let [OptionsManager, setOptionsManager] = useState<navOptions[]>([{ logo: home, text: "INICIO", active: true, route: "/" }, { logo: transport, text: "CATALOGO", active: false, route: "/catalogo" }, { logo: info, text: "INFORMACION", active: false, route: "/informacion" }, { logo: instagram, text: "INSTAGRAM"}])

  let [NavActive, setNavActive] = useState<boolean>(false)

  let NavMenu = useRef<HTMLDivElement>(null)

  const location = useLocation()

  const navigateTo = useNavigate()

  useEffect(() => {

    const handleOutside = (event: PointerEvent) => {

      if (NavMenu.current && !NavMenu.current.contains(event.target as Node) ) {

        setNavActive(false)

      }

    }

    document.addEventListener("pointerdown", handleOutside)

    return () => {

      document.removeEventListener("pointerdown", handleOutside)
    }

  }, []);

  useEffect(() => {

    setOptionsManager(prevArr => prevArr.map((data) => ({

      ...data,
      active: data.route ? data.route === "/" ? location.pathname === "/" : location.pathname.startsWith(data.route) : false

      // active: location.pathname === data.route
      // solia ser esta la linea antes de hacer el product page (/catalogo/25)
      
    })))

  }, [location.pathname])

  let [userLoggedIn, setUserLoggedIn] = useState<boolean>(false)

  const provider = new GoogleAuthProvider()

  const [LocalLoading, setLocalLoading] = useState<boolean>(false)
  const [showWelcome, setShowWelcome] = useState(false)
  const [showGoodbye, setShowGoodbye] = useState({status: false, key: 0})

  const rememberName = useRef<string | null | undefined>(null)

  async function LogIn() {

    setLocalLoading(true)

   try {

     const success = await signInWithPopup(auth, provider)

     if(success) {

      setUserLoggedIn(true) 
      setLocalLoading(false)
      setShowWelcome(true)
      setShowGoodbye(preVal => ({status: false, key: preVal.key}))
    
    }

    //  navigateTo("/")

   } catch(error) {

      setUserLoggedIn(false)
      setLocalLoading(false)

   }

  }

async function LogOut() {

      setLocalLoading(true)

      rememberName.current = user?.displayName

  try {

    await signOut(auth)

    setUserLoggedIn(false)
    setLocalLoading(false)
    setShowGoodbye(preVal => ({status: true, key: preVal.key + 1}))
    setShowWelcome(false)

    // navigateTo("/")

  } catch (error) {

    setUserLoggedIn(true)
    setLocalLoading(false)

  }

}

const userContext = useContext(AuthContext)

if (!userContext) return null

const {user, loading} = userContext

useEffect(() => {

  if (loading) return

  if (user) {

    setUserLoggedIn(true)

  } else {

    setUserLoggedIn(false)

  }

}, [user, loading])

  return (

    <Fragment>

{LocalLoading ?            <div style={{ position: "fixed", width: "100%", height: "100%", top: "0px", left: "0px", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgb(4, 6, 5, 0.8)", zIndex: "1000" }}><BarLoader color="#E60410" width={"50%"} height={"5px"} /></div>
: ""}

{showWelcome ? <LoggedInCheckWelcome userName={user?.displayName}></LoggedInCheckWelcome> : ""}

{showGoodbye.status ? <LoggedOutCheckGoodbye key={showGoodbye.key} userName={rememberName.current}></LoggedOutCheckGoodbye> : ""}


    <>

      <div className="MainNav-Mobile">

        <div className="BurgerMenu-Mobile" onClick={() => { setNavActive(true) }}><span className="material-symbols-outlined fixSpanBurger">menu</span></div>

        <div className="Logo-Mobile">

          <img className="PicLogo-Mobile" loading='eager' decoding='async' fetchPriority="high" src={LogoMiniGarageAr} alt="MiniGarageAr"></img>

        </div>

{!userLoggedIn ?        <div className="LogInButton-Mobile" onClick={() => {LogIn()}}>

          <button type="button" className="ButtonToLog">Iniciar sesión</button>

        </div> :

        <div className="LoggedInPanel">

          <div className="LoggedInIcons">

             <img src={favorite} className="LoggedInIconsPic" onClick={() => {navigateTo("/favoritos")}}></img>

             <img src={favoriteActive} className="LoggedInIconsPic_ACTIVE" onClick={() => {navigateTo("/favoritos")}}></img>

             {/* <div className="LoggedInIconNumber">

              <span className="LoggedInNumberSpan" onClick={() => {navigateTo("/favoritos")}}>+5</span>  

             </div> elimino este contador para ahorrar en peticiones a la db */}

          </div>

          <div className="LoggedInIcons LoggedInIconPCMarginFix">

             <img src={cartNav} className="LoggedInIconsPic" onClick={() => {navigateTo("/carrito")}}></img>

             <img src={cartNavPicActive} className="LoggedInIconsPic_ACTIVE" onClick={() => {navigateTo("/carrito")}}></img>

             {/* <div className="LoggedInIconNumber">

              <span className="LoggedInNumberSpan" onClick={() => {navigateTo("/carrito")}}>+5</span>  

             </div> elimino este contador para ahorrar en peticiones a la db */}

          </div>

          <div className="LoggedInIcons">

             <img src={userPic} className="LoggedInIconsPic" onClick={() => {LogOut()}}></img>

             <img src={userPicActive} className="LoggedInIconsPic_ACTIVE" onClick={() => {LogOut()}}></img>

          </div> 

        </div> }

      </div>

      {NavActive ? <div className="BurgerNav-Mobile" ref={NavMenu}>

        <div className="MenuLogo">

          <img className="PicLogoMenu" src={LogoMiniGarageAr} alt="MiniGarageAr"></img>

          <span onClick={() => { setNavActive(false) }} className="material-symbols-outlined CloseMenu">close</span>

        </div>

        {OptionsManager.map((data: navOptions) => {
          return <div className={data.active ? "MenuOption MenuOptionActive" : "MenuOption"} onClick={() => {setNavActive(false); if (data.route) {navigateTo(data.route)} else {window.open("https://www.instagram.com/garageminiarg/?hl=es", "_blank", "noopener,noreferrer")}}}>

            <div className="MenuOptionLogo">

              <img className="MenuOptionLogoPic" src={data.logo} alt="MiniGarageAr"></img>

            </div>

            <div className="MenuOptionName">

              <span className="MenuOptionText">{data.text}</span>

            </div>

          </div>
        })}


      </div> : ""}

    </>

      </Fragment>

  )
}

export default NavBar