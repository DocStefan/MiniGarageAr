// import React from 'react'
import "../styles/Carrito.css"

import LastBack from '../assets/LastBack.webp'
import cartRemove from '../assets/cartRemove.webp'

import { useNavigate } from "react-router-dom"

import noCart from '../assets/noCart.webp'

import useResponsiveDetect from "../customHooks/responsiveDetect"

import { useState, useEffect } from "react"
import api from "../config/axios"
import { useToast } from "../customHooks/AddedFavoriteContext"


function Carrito() {

  const navegar = useNavigate()

  const [localLoading, setLocalLoading] = useState<boolean>(true)

  let [carritoData, setCarritoData] = useState<arrivalsData[] | []>([])

  let [total, setTotal] = useState<number>(0)

  const { showFavoriteToast } = useToast();

  async function getCarritoData() {

    setLocalLoading(true)

    try {

      let response = await api.get("/cart")

      if (response) {

        setCarritoData(response.data)

        const total = response.data.reduce((preVal: number, data: arrivalsData) => preVal + (data.price * data.stockwanted),0)

        setTotal(total)

      }

    } catch (error) {

      setCarritoData([])

    } finally {

      setLocalLoading(false)

    }

  }

  let [deletingId, setDeletingId] = useState<number>(-1)

  async function deleteCarrito(id: number): Promise<boolean> {

    try {

      let response = await api.delete("/cart", { params: { id: id } })

      if (response) {

        try {

          let responseNewData = await api.get("/cart")

          if (responseNewData) {

            setCarritoData(responseNewData.data)

            const total = responseNewData.data.reduce((preVal: number, data: arrivalsData) => preVal + (data.price * data.stockwanted),0)

            setTotal(total)

            return true

          } else {

            return false

          }

        } catch (error) {

            return false

        }

      } else {

        return false

      }

    } catch (error) {

        return false

    } finally {

      setDeletingId(-1)

    }

  }

  useEffect(() => {

    getCarritoData()

  }, [])

  interface arrivalsData {

    id: number,
    status?: string,
    img: string,
    name: string,
    line: string,
    price: number,
    brand: string,
    stock: number,

    stockwanted: number

  }

  const screen = useResponsiveDetect()

  return (

    <div className="CartMain">

      <div className="CarritoTittle">

        <div className="CarritoTittleSpan">CARRITO</div>

      </div>

      <>

        {/* <div className="ProductosEnCarrito"> */}

        {localLoading ? <div className="ProductosEnCarrito"> {Array.from({ length: 6 }, () => undefined).map((data) => {
          return (

            <div className="LoadingCartProductPostBox">

              <div className="LoadingCartImageContainer"><div className="LoadingCartImage"></div></div>

              <div className="LoadingCartProductText">

                <div className="LoadingCartProductName"></div>

                <div className="LoadingCartProductLine"></div>

                <div className="LoadingCartProductPrice"></div>

              </div>

              <div className="LoadingCartProductButtons">

                <div className="LoadingCartRemoveButton"></div>

                <div className="LoadingCartQuantityButton"></div>

              </div>

            </div>

          )
        })} </div> : carritoData.length ? <div className="ProductosEnCarrito"> {carritoData.map((data) => {

          return (

            <div className="CartProductPostBox">

              <div className="BeingDeletedIdPost" onClick={(event) => {event.stopPropagation()}} style={{width: "100%", height: "100%", backgroundColor: "rgb(4, 6, 5, 0.8)", position: "absolute", zIndex: 500, display: deletingId === data.id ? "flex" : "none", cursor: "default" }}></div>

              <div className="CartImageContainer" style={{ backgroundImage: `url("${LastBack}")` }}>

                <img className="CartImage" src={data.img}></img>

                <div className="PicDegradeCartPostLeft"></div>

              </div>

              <div className="CartProductText">

                <span className="CartProductName">{data.name}</span>

                <span className="CartProductLine">{data.line}</span>

                <span className="CartProductPrice">{new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2, }).format(data.price)}</span>

              </div>

              <div className="CartProductButtons">

                <div className="CartRemoveButton" onClick={async (event) => {event.stopPropagation(); setDeletingId(data.id); const deleted : boolean = await deleteCarrito(data.id); if(deleted) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: false, FavTrueCartFalse: false})}}}>

                  <img src={cartRemove} className="CartRemoveButtonLogo"></img>

                </div>

                <div className="CartQuantityButton">

                  {/* <div className="CartQuantityTopPseudoBorder" style={{top: "-2px"}}></div>
                  <div className="CartQuantityBottomPseudoBorder" style={{bottom: "-2px"}}></div> */}

                  {/* <div className="CartMinusQuantity">

                     <img src={minusProduct} className="CartQuantityMinusAndPlusLogo" style={{width: "50%"}}></img>

                   </div> */}

                  <div className="CartQuantityNumber">x{data.stockwanted}</div>

                  {/* <div className="CartPlusQuantity">

                     <img src={plusProduct} className="CartQuantityMinusAndPlusLogo" style={{width: "70%"}}></img>
                  
                   </div> */}

                </div>

              </div>

            </div>

          )

        })} </div>

          :

          <div className="EmptyCart">

            <img className="EmptyCartLogo" src={noCart}></img>

            <span className="EmptyCartFirstText" style={{ color: "#FFFFFF" }}>CARRITO VACIO</span>

            <span className="EmptyCartSecondText" style={{ color: "#E60410", marginTop: "4px" }}>¡AGREGA EL PRIMERO!</span>

            <div className="EmptyCartButton" style={{ marginTop: "13px" }}>

              <button type="button" className="ButtonToCatalogueEmptyCart" onClick={() => { navegar("/catalogo") }}><div className="ButtonEmptyCartText">IR AL CATALOGO{screen === "PC" ? <div className="AnimBlockEmptyCart"></div> : ""}</div></button>

            </div>

          </div>

        } </>


      {/* </div> */}

      {!localLoading && !carritoData.length ? "" : <div className="CarritoResume">

        <div className="ResumeTextAndTotal">

          <span className="ResumeTextTittle">TOTAL:</span>

          <span className="ResumeTextPrice">{localLoading || deletingId !== -1 ? "-" : new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2, }).format(total)}</span>

        </div>

         <div className="ResumeButton">

          {localLoading || deletingId !== -1 ? "" : <button className="ConfirmButton" type="button">CONFIRMAR COMPRA{screen == "PC" ? <div className="AnimBlockConfirmButton"></div> : ""}</button>}

        </div>

      </div> }

    </div>

  )

}

export default Carrito
