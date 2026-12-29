import "../styles/AddedFavorite.css"
import close from '../assets/plusProduct.webp'
import { useEffect, useState } from "react"


function AddedFavorite({carName, carPic, addTrueRemoveFalse} : {carName: string, carPic: string, addTrueRemoveFalse: boolean}) {

  const [displayManager, setDisplayManager] = useState<boolean>(true)

  useEffect(() => {setDisplayManager(true)}, [])

  return (

    <>

{displayManager ?    <div className="AddedFavoriteSignContainer" onAnimationEnd={() => {setDisplayManager(false)}}>
        
       <div className="AddFavoriteLogoContainer"> 

         <img className="AddFavoriteLogo" src={carPic} ></img>

       </div>

       <div className="AddFavoriteTextContainer">

         <span className="AddFavoriteTittle"><span className="material-symbols-outlined AddFavoriteTextLogo" style={{fontVariationSettings: addTrueRemoveFalse ? "'FILL' 1" : "'FILL' 0"}}>favorite</span>{addTrueRemoveFalse ? "Añadido a favoritos" : "Eliminado de favoritos"}</span>

         <span className="AddFavoriteCarName">{carName}</span>

       </div>

       <div className="AddFavoriteCloseButton" onClick={() => {setDisplayManager(false)}}>

         <img className="AddFavoriteCloseButtonLogo" src={close}></img>

       </div>

    </div> : ""}

    </>

  )

}

export default AddedFavorite