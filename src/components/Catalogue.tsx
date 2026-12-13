// import React from 'react'
import "../styles/Catalogue.css"
import useResponsiveDetect from "../customHooks/responsiveDetect"
// import { useScroll } from "../customHooks/useScroll"
import { useNavigate } from "react-router"
import search from '../assets/search.webp'
import filter from '../assets/filter.webp'
import down from '../assets/down.webp'
import trash from '../assets/trash.webp'
import close from '../assets/close.webp'

import LastBack from '../assets/LastBack.webp'
import noResults from '../assets/noResults.webp'
import { useState, useRef, useEffect, useContext } from "react"
import { AuthContext } from "../customHooks/authContext"
import api from "../config/axios"



function Catalogue() {

 const screen = useResponsiveDetect()
//  const scrollTo = useScroll()
 const navegar = useNavigate()

 const [FilterActive, setFilterActive] = useState<boolean>(false)

 const FilterMenu = useRef<HTMLDivElement>(null)
 const FilterButton = useRef<HTMLDivElement>(null);

   const userContext = useContext(AuthContext)

   if (!userContext) return null;

   const {user} = userContext

     interface arrivalsData {

      id: number,
      status: string,
      img: string,
      name: string,
      line: string,
      price: number,

    }

    let [catalogueCounter, setCatalogueCounter] = useState<{count: number, status: boolean, max: number | null }>({count: 1, status: true, max: null})
    let [catalogueData, setCatalogueData] = useState<arrivalsData[] | []>([])

    let [LocalLoading, setLocalLoading] = useState<boolean>(true)
    
    async function GetCatalogueData() {

       try {


          let response = await api.get("/catalogo", {params: {Count: catalogueCounter.count}})

          setCatalogueData(prev => [...prev, ...response.data.products])
          setCatalogueCounter(prev => ({...prev, max: response.data.productsMax}))

       }

       catch(error: any) {

        setCatalogueCounter(prev => ({

           ...prev,
           status: false,

        }))

       } finally {

         setLocalLoading(false)

       }

    }

    function catalogueCounterHandler() {

      if(catalogueData.length === catalogueCounter.count * 40) {

        setCatalogueCounter(prev => ({

           ...prev,
           count: prev.count + 1,
           status: true,

        }))

      } 

    }

    useEffect(() => {

      GetCatalogueData()

    }, [catalogueCounter.count])

    useEffect(() => {

      if (catalogueData.length == catalogueCounter.max && catalogueData.length > 0) {

        setCatalogueCounter(prev => ({

           ...prev,
           status: false,

        }))

      }

    }, [catalogueData])

    // console.log(catalogueData)


   useEffect(() => {
 
     const handleOutside = (event: PointerEvent) => {

          const target = event.target as Node;
 
       if (FilterMenu.current && !FilterMenu.current.contains(event.target as Node) && !FilterButton.current?.contains(target)) {
 
         setFilterActive(false)
 
       }
 
     }
 
     document.addEventListener("pointerdown", handleOutside)
 
     return () => {
 
       document.removeEventListener("pointerdown", handleOutside)
     }
 
   }, []);

  return (
    
    <div className="MainCatalogue">

       <div className="CatalogueTittle">CATALOGO</div>

       <div className="CatalogueSearchAndFilter">

         <div className="SearchBar">

            <img src={search} className="SearchInputLogo"></img>

            <input type="search" className="SearchInput" placeholder="Buscar"></input>

         </div>

         <div className="OpenFiltersButton"   ref={FilterButton} onClick={() => {setFilterActive(prev => !prev)}}>

           <button className="FilterButton"><img src={filter} className="FilterButtonLogo"></img><span className="ButtonFilterText">FILTROS</span><img src={down} className="FilterButtonLogo" style={{transform: FilterActive ? "rotateX(180deg)" : ""}}></img></button>

         </div>

       </div>

{FilterActive ?       <div className="FiltersMenu" ref={FilterMenu}>

         <div className="FilterOption">

            <div className="FilterOptionTittle">LINEA / CATEGORIA</div>

            <div className="ScrollableOptionContainer">

            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Linea</span>

            </div>

         </div>

         <div className="FilterOption" style={{borderLeft: "2px solid #555555"}}>

            <div className="FilterOptionTittle">MARCA</div>

            <div className="ScrollableOptionContainer">

            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>
            <span className="FilterMenuUption"><input type="checkbox" className="SquareInput"></input>Marca</span>

            </div>

         </div>

         <div className="OpenedFilterButtons">

              <button type="button" className="SelectedFilters" onClick={() => {setFilterActive(false)}}>APLICAR FILTROS</button>

         </div>
        
       </div> : ""}

       <div className="SelectedFilterSection">

         <div className="ActiveFiltersPanel">

           <button type="button" className="DeleteFiltersQuickButton">Filtro<img className="DeleteFiltersQuickButtonLogo" src={close}></img></button>
           <button type="button" className="DeleteFiltersQuickButton">Filtro<img className="DeleteFiltersQuickButtonLogo" src={close}></img></button>
           <button type="button" className="DeleteFiltersQuickButton">Filtro<img className="DeleteFiltersQuickButtonLogo" src={close}></img></button>
           <button type="button" className="DeleteFiltersQuickButton">Filtro<img className="DeleteFiltersQuickButtonLogo" src={close}></img></button>

         </div>

         <div className="CleanFiltersAndNuM">

          <button type="button" className="CleanFiltersQuickButton"><img className="CleanFiltersQuickButtonLogo" src={trash}></img>Limpiar filtro</button>

          <span className="ResultsCount">12 Resultados</span>

         </div>

       </div>

       {catalogueData.length ? <div className="ResultsSection">

               {catalogueData.map((data) => {

                  return (

                <div className="CatalogueShowcasePostBox" onClick={() => {navegar(`/catalogo/${data.id}`)}} style={{backgroundImage: `url("${LastBack}")`}}>

{user ?                    <div className="CatalogueFavIconCont"><span className="material-symbols-outlined CatalogueFavIcon">favorite</span></div> : ""
}
                    <div className="CatalogueDataImage">

                      <img className="CatalogueDataImageContainer" src={data.img}></img>

                    </div>

                    <div className="CatalogueDataText">

                      <span className="CatalogueTextNAME">{data.name}</span>

                      <span className="CatalogueTextBRAND">{data.line}</span>

                      <span className="CatalogueTextPRICE">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(data.price)}</span>

                    </div>

                </div> 
                
              )
               })}

       </div> : LocalLoading ? <div className="ResultsSection"> {Array.from({length: 20}).map((data) => {

        return (<div className="CatalogueLoadingShowcasePostBox" >

                <div className="CatalogueLoadingPic"></div>

                <div className="CatalogueLoadingName"></div>

                <div className="CatalogueLoadingBrand"></div>

                <div className="CatalogueLoadingPrice"></div>

              </div>)

       })} </div>  : 
       
       <div className="NoResultsSection">

         <img src={noResults} className="NoResultsLogo"></img>

         <span className="NoResultsText" style={{color: "#FFFFFF", cursor: "default"}}>NO SE ENCONTRARON</span>

         <span className="NoResultsText" style={{color: "#E60410", marginTop: "4px", cursor: "default"}}>RESULTADOS</span>

       </div>

       }

{catalogueCounter.status && catalogueData.length ? <div className="CataloguePaginator">

         <button type="button" className="ButtonMoreCatalogue" onClick={() => {catalogueCounterHandler()}}><div className="ButtonMoreCatalogueText">MAS RESULTADOS{screen === "PC" ? <div className="AnimBlockMoreCatalogue"></div> : ""}</div></button>

       </div> : ""}

    </div>

  )

}

export default Catalogue