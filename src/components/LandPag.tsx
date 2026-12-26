// import React from 'react'
import "../styles/LandPag.css"
import LandBack from '../assets/LandBack.webp'
import { useNavigate } from "react-router-dom"
import fondoLandPc from '../assets/fondoLandPc.webp'
import useResponsiveDetect from "../customHooks/responsiveDetect"
import { useScroll } from "../customHooks/useScroll"



function LandPag() {

 const navegar = useNavigate()

 const screen = useResponsiveDetect()

 const scrollTo = useScroll()

  return (

    <div className="MaindLand-Mobile" id="Land" onClick={() => { if(screen === "PC") {scrollTo("Land")}}}>

       <img className="BackPic-Mobile" loading='eager' decoding='async' fetchPriority="high" src={screen === "PC" ? fondoLandPc : LandBack}></img>

       <div className="PicDegradeLandTop"></div>

       <div className="PicDegradeLandBottom"></div>

       <div className="LandTextContainer">

         <span className="WelcomeText"><div style={{color:"#FFFFFF"}}>Bienvenido a</div>GarageMiniAr</span>
         
         <span className="SecondText">Tu proximo Hot Wheels te esta esperando</span>

         <button className="LandButton" type="button" onClick={() => {navegar("/catalogo")}}>VER CATALOGO{screen == "PC" ? <div className="AnimBlock"></div> : ""}</button>

       </div>

    </div>

  )
}

export default LandPag