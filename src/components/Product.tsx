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

function Product() {

 const { productId } = useParams()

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

 const [productManager, setProductManager] = useState<arrivalsData>({id: 0, status: "", img: "noPic", name: "", line: "", price: 0, brand: "", stock: 0})
 
 let [localLoading, setLocalLoading] = useState<boolean>(true)

 async function getProductById() {

  try {

   const response = await api.get("/catalogo/productPage", {params: {id: productId}})

  //  await new Promise(resolve => setTimeout(resolve, 5000))
  // para testear loadingStates

   setProductManager(response.data)

  }

  catch(error) {

   console.log(error)

  }

  finally {

   setLocalLoading(false)

  }

 }

 useEffect(() => {

  getProductById()

 }, [])

 const userContext = useContext(AuthContext)
 
 if (!userContext) return null
 
 const {user} = userContext

  return (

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
      
<div className="ProductPicContainer" style={{backgroundImage: `url("${LastBack}")`}}>

        <img className="ProductPic" loading='eager' decoding='async' fetchPriority="high" src={productManager?.img}></img>

<div className="ProductFavIconCont"><span className="material-symbols-outlined ProductFavIcon">favorite</span></div>
      
      </div>

      <div className="ProductTextsContainer">

         <span className="ProductTittle">{productManager.name?.toUpperCase()}</span>

         <span className="ProductLine">{productManager?.line}</span>

         <span className="ProductPrice">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(productManager?.price)}</span>

      </div>

      <div className="ProductPanel">

        <div className="AddSection">

           <span className="AddSectionTittle">CANTIDAD</span>

           <div className="AddSectionPanel">

             <div className="PanelButtonMinus" style={{backgroundColor: "#373C3D", marginLeft: "-1px"}}>

               <img className="PanelButtonLogo" src={minusProduct}></img>

             </div>

             <span className="SelectedAddition">0</span>

             <div className="PanelButtonPlus" style={{backgroundColor: "#E60410", marginRight: "-1px"}}>

               <img className="PanelButtonLogo" style={{width: "70%"}} src={plusProduct}></img>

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

<div className="ProductButtonPanel">

        <div className="AddToCartStuff">

         <img className="AddToCartLogo" src={cart}></img>

         <span className="AddToCartButton">AGREGAR AL CARRITO</span>

        </div>

      </div> 
      
      </>

      :

      <>
      
 <div className="ProductPicContainer" style={{backgroundImage: `url("${LastBack}")`}}>

        <img className="ProductPic" loading='eager' decoding='async' fetchPriority="high" src={productManager?.img}></img>

      </div>

      <div className="ProductTextsContainer">

         <span className="ProductTittle">{productManager.name?.toUpperCase()}</span>

         <span className="ProductLine">{productManager?.line}</span>

         <span className="ProductPrice">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(productManager?.price)}</span>

      </div>

      <div className="ProductPanel">

        <div className="AddSection">

           <span className="AddSectionTittle">CANTIDAD</span>

           <div className="AddSectionPanel">

             <div className="PanelButtonMinus" style={{backgroundColor: "#373C3D", marginLeft: "-1px"}}>

               <img className="PanelButtonLogo" src={minusProduct}></img>

             </div>

             <span className="SelectedAddition">0</span>

             <div className="PanelButtonPlus" style={{backgroundColor: "#E60410", marginRight: "-1px"}}>

               <img className="PanelButtonLogo" style={{width: "70%"}} src={plusProduct}></img>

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

         <div className="ButtonToLogInFromProduct"><span className="ButtonToLogInFromProductText">Iniciar sesion</span></div>

       </div>    

      </>
      
      } 

    </div>

  )

}

export default Product