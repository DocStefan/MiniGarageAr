// import React from 'react'
import "../styles/Favoritos.css"
import noFavorites from '../assets/noFavorites.webp'

import LastBack from '../assets/LastBack.webp'

import { useNavigate } from "react-router-dom"

import useResponsiveDetect from "../customHooks/responsiveDetect"
import { useEffect, useState } from "react"
import api from "../config/axios"
import { useToast } from "../customHooks/AddedFavoriteContext"


function Favoritos() {

     const navegar = useNavigate()

     const screen = useResponsiveDetect()

     const [localLoading, setLocalLoading] = useState<boolean>(true)

     let [favoriteData, setFavoriteData] = useState<arrivalsData[] | []>([])
     let [userFavorites, setUserFavorites] = useState<number[]>([])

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

    const { showFavoriteToast } = useToast();

    async function getFavoritesData() {

      setLocalLoading(true)

      try {

        let response = await api.get("/favorites")

        if(response) {

          setFavoriteData(response.data)

        }

      } catch(error) {

         setFavoriteData([])

      } finally {

         setLocalLoading(false)

      }

    }

    let [deletingId, setDeletingId] = useState<number>(-1)

    async function deleteFavorite(id: number): Promise<boolean> {

       try {

         let response = await api.delete("/favorites", {params: {id: id}})

          if (response) {

            try {

              let responseNewData = await api.get("/favorites")

              if(responseNewData) {

                setFavoriteData(responseNewData.data)

                return true

              } else {

                return false

              }

            } catch(error) {

              return false

            }

          } else {

            return false

          }

       } catch(error) {

         return false
        
       } finally {

         setDeletingId(-1)

       }

    }

    useEffect(() => {

      getFavoritesData()

    }, [])

    useEffect(() => {

       if(favoriteData) {

         setUserFavorites(favoriteData.map((data) => Number(data.id)))

       }

    }, [favoriteData])

  return (

    <div className="MainFavorites">
        
        <div className="FavoritesTittle">

          <span className="FavoritesTittleSpan">FAVORITOS</span>

          {/* <div className="FavoritesContainer"></div> */}

        </div>

         <div className="FavoritesPostContainer">

          {localLoading ? 
          
            Array.from({length: 8}, () => undefined).map((data) => {
              
              return (

              <div className="FavoriteLoadingShowcasePostBox">

                <div className="FavoriteLoadingPic"></div>

                <div className="FavoriteLoadingName"></div>

                <div className="FavoriteLoadingBrand"></div>

                <div className="FavoriteLoadingPrice"></div>

              </div>

              )
            
            })
          
          : favoriteData.length ? 
          
          favoriteData.map((data) => {

            if (data.stock > 0) {

            return (

                <div className="FavoritePostBox" onClick={() => {navegar(`/favoritos/${data.id}`)}} style={{backgroundImage: `url("${LastBack}")`}}>

                    <div className="FavoriteIconCont"><span className="material-symbols-outlined FavoriteIcon" onClick={async (event) => {event.stopPropagation(); setDeletingId(data.id); const deleted : boolean = await deleteFavorite(data.id); if(deleted) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: false, FavTrueCartFalse: true})}}} style={{fontVariationSettings: userFavorites.includes(Number(data.id)) ? "'FILL' 1" : "'FILL' 0"}}>favorite</span></div>

                    <div className="BeingDeletedIdPost" onClick={(event) => {event.stopPropagation()}} style={{width: "100%", height: "100%", backgroundColor: "rgb(4, 6, 5, 0.8)", position: "absolute", zIndex: 500, display: deletingId === data.id ? "flex" : "none", cursor: "default" }}></div>

                    <div className="FavoriteDataImage">

                      <img className="FavoriteDataImageContainer" src={data.img}></img>

                    </div>

                    <div className="FavoriteDataText">

                      <span className="FavoriteTextNAME">{data.name}</span>

                      <span className="FavoriteTextBRAND">{data.line}</span>

                      <span className="FavoriteTextPRICE">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(data.price)}</span>

                    </div>

                </div>

            )} else {

              return (

                <div className="FavoriteShowcasePostBoxNOSTOCK" style={{backgroundImage: `url("${LastBack}")`}}>

                    <div className="FavoriteIconCont"><span className="material-symbols-outlined FavoriteIcon" onClick={async (event) => {event.stopPropagation(); setDeletingId(data.id); const deleted : boolean = await deleteFavorite(data.id); if(deleted) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: false, FavTrueCartFalse: true})}}} style={{fontVariationSettings: userFavorites.includes(Number(data.id)) ? "'FILL' 1" : "'FILL' 0", cursor: "pointer"}}>favorite</span></div>

                    <div className="BeingDeletedIdPost" onClick={(event) => {event.stopPropagation()}} style={{width: "100%", height: "100%", backgroundColor: "rgb(4, 6, 5, 0.8)", position: "absolute", zIndex: 500, display: deletingId === data.id ? "flex" : "none", cursor: "default" }}></div>

                    <div className="NoStockBackFavorite">
                      
                      <div className="NoStockTextContainerFavorite">
                        
                        <span className="NoStockTextFavorite">SIN STOCK</span>

                      </div>  
                       
                    </div>

                    <div className="FavoriteDataImage">

                      <img className="FavoriteDataImageContainer" src={data.img}></img>

                    </div>

                    <div className="FavoriteDataText">

                      <span className="FavoriteTextNAME">{data.name}</span>

                      <span className="FavoriteTextBRAND">{data.line}</span>

                      <span className="FavoriteTextPRICE">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(data.price)}</span>

                    </div>

                </div>)

            }
          })
          
          : 
          
        <div className="NoFavoritesContainer">

           <img className="NoFavoritesLogo" src={noFavorites}></img>

           <span className="NoFavoritesFirstText" style={{color: "#FFFFFF", marginTop: "-7.5px"}}>NO HAY FAVORITOS</span>

           <span className="NoFavoritesSecondText" style={{color: "#E60410", marginTop: "4px"}}>¡AGREGA EL PRIMERO!</span>

            <div className="FavoriteButton" style={{marginTop: "13px"}}>

               <button type="button" className="ButtonToCatalogueFavorite" onClick={() => {navegar("/catalogo")}}><div className="ButtonFavoriteText">IR AL CATALOGO{screen === "PC" ? <div className="AnimBlock"></div> : ""}</div></button>

            </div>

        </div>}

        </div>
      
    </div>

  )

}

export default Favoritos
