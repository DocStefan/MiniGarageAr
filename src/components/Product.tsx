import { useState, useEffect, useContext } from "react"
import { useParams } from "react-router-dom"
import "../styles/Product.css"

import LastBack from '../assets/LastBack.webp'
import plusProduct from '../assets/plusProduct.webp'
import minusProduct from '../assets/minusProduct.webp'
import transport from '../assets/transport.webp'
import cart from '../assets/cart.webp'

import userLogo from '../assets/userProductLogo.webp'

import { AuthContext } from "../customHooks/authContext"
import api from "../config/axios"
import { useToast } from "../customHooks/AddedFavoriteContext"

import { useNavigate } from "react-router-dom"
import axios from "axios"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"
import { auth } from "../config/firebase"
import LoggedInCheckWelcome from "./LoggedInCheckWelcome"
import { BarLoader } from "react-spinners"


function Product() {

  const { productId } = useParams()

  const { showFavoriteToast } = useToast();

  const userContext = useContext(AuthContext)

  const navegar = useNavigate()

  if (!userContext) return null

  const { user } = userContext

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

  const [productManager, setProductManager] = useState<arrivalsData>({ id: 0, status: "", img: "noPic", name: "", line: "", price: 0, brand: "", stock: 0 })

  let [localLoading, setLocalLoading] = useState<boolean>(true)

  let [favoriteData, setFavoriteData] = useState<number[]>([])

  interface stockManager {

    wanted: number,
    max: number

  }

  let [stockWantedManager, setStockWantedManager] = useState<stockManager>({wanted: 1, max: -1})

  async function getProductById() {

    setLocalLoading(true)

    try {

      const response = await api.get("/catalogo/productPage", { params: { id: productId } })

      //  await new Promise(resolve => setTimeout(resolve, 5000))
      // para testear loadingStates

      setProductManager(response.data)

      setStockWantedManager(({wanted: 1, max: response.data.stock}))

    }

    catch (error) {

      if (axios.isAxiosError(error)) {

        if (error.response?.status === 404) {

          navegar(-1);

        }

      }

    }

    finally {

      setLocalLoading(false)

    }

  }

  async function getFavoritesData() {

    try {

      let response = await api.get("/favorites")

      if (response) {

        setFavoriteData(response.data.map((data: arrivalsData) => data.id))

      }

    } catch (error) {

      setFavoriteData([])

    }

  }

  useEffect(() => {

    if (user) {

      getFavoritesData()

    }

  }, [user])


  async function deleteFavorite(id: number): Promise<boolean> {

    if (user) {

      try {

        let response = await api.delete("/favorites", { params: { id: id } })

        if (response) {

          getFavoritesData()

          return true

        } else {

          return false

        }

      } catch (error) {

        return false

      }

    }

    return false

  }

  async function addFavorite(id: number): Promise<boolean> {

    if (user) {

      try {

        let response = await api.post("/favorites", {}, { params: { id: id } })

        // -----------------------------------------------------------
        // las peticiones POST que solo tengan query (params) 
        // deben llevar el body vacio ( {} ) 
        // porque sino no entran en el server 
        // -----------------------------------------------------------

        if (response) {

          getFavoritesData()

          return true

        } else {

          return false

        }

      } catch (error) {

        return false

      }

    }

    return false

  }

  useEffect(() => {

    getProductById()

  }, [])

  function UpdateStockWanted(AddTrueRemoveFalse: boolean) {

    if(AddTrueRemoveFalse && stockWantedManager.wanted < stockWantedManager.max) {

       setStockWantedManager(preVal => ({wanted: preVal.wanted + 1, max: preVal.max}))

    }

    if(!AddTrueRemoveFalse && stockWantedManager.wanted > 1) {

       setStockWantedManager(preVal => ({wanted: preVal.wanted - 1, max: preVal.max}))

    } 

  }

  let [loadingAddProduct, setLoadingAddProduct] = useState<boolean>(false)

  async function addToCart(id:number, stock_wanted:number): Promise<boolean> {

    setLoadingAddProduct(true)

    try {

      const response = await api.post("/cart", {id:id, stock_wanted: stock_wanted})

      if(response) {

         return true

      } else {

         return false

      }

    } catch(error) {

       console.log(error)

       return false

    } finally {

      setLoadingAddProduct(false)

    } 

  }

  const provider = new GoogleAuthProvider()
  const [showWelcome, setShowWelcome] = useState(false)
  const [LocalLoadingLogIn, setLocalLoadingLogIn] = useState(false)

  async function LogIn() {

    setLocalLoadingLogIn(true)

   try {

     const success = await signInWithPopup(auth, provider)

     if(success) {

      setShowWelcome(true)

    }

   } catch(error) {



   } finally {

      setLocalLoadingLogIn(false)

   }

  }

  useEffect(() => {

    if(showWelcome){
      
      setTimeout(() => {setShowWelcome(false)}, 4500)
    
    }}
    
  , [showWelcome])

  useEffect(() => {

   if(!user) {

     setShowWelcome(false)

   }

  }, [user])

  return (

    <>

{LocalLoadingLogIn ?            <div style={{ position: "fixed", width: "100%", height: "100%", top: "0px", left: "0px", display: "flex", justifyContent: "center", alignItems: "center", backgroundColor: "rgb(4, 6, 5, 0.8)", zIndex: "1000" }}><BarLoader color="#E60410" width={"50%"} height={"5px"} /></div>
: ""}

  {showWelcome ? <LoggedInCheckWelcome userName={user?.displayName}></LoggedInCheckWelcome> : ""}

    <div className="ProductPageMain">

      {localLoading ? <>     <div className="LoadingProductPicContainer"></div>

        <div className="LoadingProductTextsContainer">

          <div className="LoadingProductTittle"></div>

          <div className="LoadingProductLine"></div>

          <div className="LoadingProductPrice"></div>

        </div>

        <div className="LoadingProductPanel">

          <div className="LoadingAddSection">

            <div className="LoadingAddSectionTittle"></div>

            <div className="LoadingAddSectionPanel"></div>

          </div>

          <div className="LoadingStockSection">

            <div className="LoadingStockLogo"></div>

            <div className="LoadingStockNumber"></div>

          </div>

        </div>

        <div className="LoadingProductButtonPanel"></div> </> :

        user ?

          <>

            <div className="ProductPicContainer" style={{ backgroundImage: `url("${LastBack}")` }}>

              <img className="ProductPic" loading='eager' decoding='async' fetchPriority="high" src={productManager?.img}></img>

              <div className="ProductFavIconCont"><span className="material-symbols-outlined ProductFavIcon" onClick={async (event) => { event.stopPropagation(); if (favoriteData.includes(productManager.id)) { const deleted: boolean = await deleteFavorite(Number(productManager.id)); if (deleted) { showFavoriteToast({ carName: productManager.name, carPic: productManager.img, addTrueRemoveFalse: false, FavTrueCartFalse: true }) } } else { const uploaded: boolean = await addFavorite(Number(productManager.id)); if (uploaded) { showFavoriteToast({ carName: productManager.name, carPic: productManager.img, addTrueRemoveFalse: true, FavTrueCartFalse: true }) } } }} style={{ fontVariationSettings: favoriteData.includes(productManager.id) ? "'FILL' 1" : "'FILL' 0" }}>favorite</span></div>

            </div>

            <div className="ProductTextsContainer">

              <span className="ProductTittle">{productManager.name?.toUpperCase()}</span>

              <span className="ProductLine">{productManager?.line}</span>

              <span className="ProductPrice">{new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2, }).format(productManager?.price)}</span>

            </div>

            <div className="ProductPanel">

              <div className="AddSection">

                <span className="AddSectionTittle">CANTIDAD</span>

                <div className="AddSectionPanel">

                  <div className="PanelButtonMinus" onClick={() => {stockWantedManager.wanted > 1 ? UpdateStockWanted(false) : ""}} style={{ backgroundColor: "#373C3D", marginLeft: "-1px" }}>

                    {stockWantedManager.wanted > 1 ? "" : <div className="PanelButtonLOCKED"></div>}

                    <img className="PanelButtonLogo" src={minusProduct}></img>

                  </div>

                  <span className="SelectedAddition">{stockWantedManager?.wanted}</span>

                  <div className="PanelButtonPlus" onClick={() => {stockWantedManager.wanted < stockWantedManager.max ? UpdateStockWanted(true) : ""}} style={{ backgroundColor: "#E60410", marginRight: "-1px" }}>

                    {stockWantedManager.wanted < stockWantedManager.max ? "" : <div className="PanelButtonLOCKED"></div>}

                    <img className="PanelButtonLogo" style={{ width: "70%" }} src={plusProduct}></img>

                  </div>

                </div>

              </div>

              <div className="StockSection">

                <div className="StockLogo">

                  <img className="StockPic" src={transport}></img>

                </div>

                <div className="StockNumber">

                  <span className="StockText">EN STOCK: {productManager?.stock}</span>

                </div>

              </div>

            </div>

{loadingAddProduct ? 

            <div className="LoadingAdditionProductButtonPanel" >

              <div className="ProductButtonPanelLOCKED"></div>

              <div className="AddToCartStuff">

                <img className="AddToCartLogo" src={cart}></img>

                <span className="AddToCartButton">AGREGAR AL CARRITO</span>

              </div>

            </div>

: <div className="ProductButtonPanel" onClick={async () => {const added = await addToCart(productManager.id, stockWantedManager.wanted); if(added) {showFavoriteToast({carName: productManager.name, carPic: productManager.img, addTrueRemoveFalse: true, FavTrueCartFalse: false})}}}>

              <div className="AddToCartStuff">

                <img className="AddToCartLogo" src={cart}></img>

                <span className="AddToCartButton">AGREGAR AL CARRITO</span>

              </div>

            </div>}

          </>

          :

          <>

            <div className="ProductPicContainer" style={{ backgroundImage: `url("${LastBack}")` }}>

              <img className="ProductPic" loading='eager' decoding='async' fetchPriority="high" src={productManager?.img}></img>

            </div>

            <div className="ProductTextsContainer">

              <span className="ProductTittle">{productManager.name?.toUpperCase()}</span>

              <span className="ProductLine">{productManager?.line}</span>

              <span className="ProductPrice">{new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 2, }).format(productManager?.price)}</span>

            </div>

            <div className="ProductPanel">

              <div className="AddSection">

                <span className="AddSectionTittle">CANTIDAD</span>

                <div className="AddSectionPanel">

                  <div className="PanelButtonMinus" style={{ backgroundColor: "#373C3D", marginLeft: "-1px" }}>

                    <img className="PanelButtonLogo" src={minusProduct}></img>

                  </div>

                  <span className="SelectedAddition">0</span>

                  <div className="PanelButtonPlus" style={{ backgroundColor: "#E60410", marginRight: "-1px" }}>

                    <img className="PanelButtonLogo" style={{ width: "70%" }} src={plusProduct}></img>

                  </div>

                </div>

              </div>

              <div className="StockSection">

                <div className="StockLogo">

                  <img className="StockPic" src={transport}></img>

                </div>

                <div className="StockNumber">

                  <span className="StockText">EN STOCK: {productManager?.stock}</span>

                </div>

              </div>

            </div>

            <div className="ProductButtonPanelNotLoggedIn">

              <div className="NotLoggedInButtonPanelLogoContainer">

                <img className="NotLoggedInProductLogoPic" src={userLogo}></img>

              </div>

              <div className="NotLoggedInButtonPanelText">

                <span className="NotLoggedInButtonPanelTittle">¡Inicia sesion para comprar!</span>

                <span className="NotLoggedInButtonPanelDescription">Accedé a tus favoritos, administrá tu carrito y realizá tus compras.</span>

              </div>

              <div className="ButtonToLogInFromProduct" onClick={() => {LogIn()}}><span className="ButtonToLogInFromProductText">Iniciar sesion</span></div>

            </div>

          </>

      }

    </div>

    </>

  )

}

export default Product