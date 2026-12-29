import "../styles/LastArrivals.css"
import LastBack from '../assets/LastBack.webp'
import useResponsiveDetect from "../customHooks/responsiveDetect"
import { useScroll } from "../customHooks/useScroll"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import api from "../config/axios"
import noResults from '../assets/noResults.webp'

function LastArrivals() {

    const navegar = useNavigate()

    const screen = useResponsiveDetect()

    const scrollTo = useScroll()

     interface arrivalsData {

      id: number,
      status?: string,
      img: string,
      name: string,
      line: string,
      price: number,
      brand: string,
      stock: number,

    }

    const [LocalLoading, setLocalLoading] = useState<boolean>(true)

    const [ArrivalsData, setArrivalsData] = useState<arrivalsData[]>([])

    async function getLast4CatalogueItems() {

      setLocalLoading(true)

      try {

        let response = await api.get("/catalogo/arrivals")

        setArrivalsData(response.data)

      } catch(error) {



      } finally {

        setLocalLoading(false)

      }

    }

    useEffect(() => {

     getLast4CatalogueItems()

    }, [])

    return (

        <div className="LastArrivals-Mobile" id="Arrivals" onClick={() => { if(screen === "PC") {scrollTo("Arrivals")}}}>

          <div className="ArrivalsTittle"><span className="FirstSpanTittle">ULTIMOS</span><span className="SecondSpanTittle">INGRESOS</span></div>

            <div className="ArrivalShowcase">

              {LocalLoading ? Array.from({length: 4}, () => undefined).map((data) => {return(

               <div className="LoadingShowcasePostBox">

                 <div className="LoadingPic"></div>

                 <div className="LoadingName"></div>

                 <div className="LoadingBrand"></div>

                 <div className="LoadingPrice"></div>

               </div>

              )}) : ArrivalsData.length ?
              
               ArrivalsData.map((data) => {

                  return (

                <div className="ShowcasePostBox" onClick={() => {navegar(`/catalogo/${data.id}`)}} style={{backgroundImage: `url("${LastBack}")`}}>

                    <div className="DataStatus"><span className="Status">{data.status}</span></div>

                    <div className="DataImage">

                      <img className="DataImageContainer" src={data.img}></img>

                    </div>

                    <div className="DataText">

                      <span className="TextNAME">{data.name}</span>

                      <span className="TextBRAND">{data.line}</span>

                      <span className="TextPRICE">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(data.price)}</span>

                    </div>

                </div> )
               }) : 

                <div className="NoResultsSection" style={{position: "absolute", width: "100%", height: "100%"}}>

                  <img src={noResults} className="NoResultsLogo"></img>

                     <span className="NoResultsText" style={{color: "#FFFFFF", cursor: "default"}}>NO SE ENCONTRARON</span>

                     <span className="NoResultsText" style={{color: "#E60410", marginTop: "4px", cursor: "default"}}>RESULTADOS</span>

                </div>

              }

            </div>

            <div className="LastArrivalButton">

               <button type="button" className="ButtonToCatalogueArrival" onClick={() => {navegar("/catalogo")}}><div className="ButtonArrivalsText">VER CATALOGO{screen === "PC" ? <div className="AnimBlock"></div> : ""}</div></button>

            </div>

        </div>

    )
}

export default LastArrivals