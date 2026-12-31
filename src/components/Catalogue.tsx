import "../styles/Catalogue.css"
import useResponsiveDetect from "../customHooks/responsiveDetect"
import { useNavigate } from "react-router-dom"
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
import { useToast } from "../customHooks/AddedFavoriteContext"



function Catalogue() {

 const screen = useResponsiveDetect()
 const navegar = useNavigate()

 const [FilterActive, setFilterActive] = useState<boolean>(false)

 const FilterMenu = useRef<HTMLDivElement>(null)
 const FilterButton = useRef<HTMLDivElement>(null);

 let [FilterDataManager, setFilterDataManager] = useState<{lines: string[], brands: string[]}>({lines: [], brands: []})
 let [SearchBarManager, setSearchBarManager] = useState<string>("")
 let [selectedLines, setSelectedLines] =useState<string[]>([])
 let [selectedBrands, setSelectedBrands] =useState<string[]>([])

 let [appliedLines, setAppliedLines] = useState<string[]>([])
 let [appliedBrands, setAppliedBrands] = useState<string[]>([])

   const userContext = useContext(AuthContext)

   if (!userContext) return null;

   const {user} = userContext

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

    let [catalogueCounter, setCatalogueCounter] = useState<{count: {value: number}, status: boolean, max: number | null }>({count: {value: 1}, status: true, max: null})
    let [catalogueData, setCatalogueData] = useState<arrivalsData[] | []>([])

    let [LocalLoading, setLocalLoading] = useState<boolean>(true)
    
    async function GetCatalogueData() {

       try {

          let response = await api.get("/catalogo", {params: {Count: catalogueCounter.count.value, Name: SearchBarManager, Line: selectedLines, Brand: selectedBrands}, paramsSerializer: {indexes: null}})

          // await new Promise(resolve => setTimeout(resolve, 5000)); 
          // para testear los estados de carga

          if(catalogueCounter.count.value === 1) {

            setCatalogueData(response.data.products)
            setCatalogueCounter(prev => ({...prev, max: response.data.productsMax}))

          } else {

            setCatalogueData(prev => [...prev, ...response.data.products])
            setCatalogueCounter(prev => ({...prev, max: response.data.productsMax}))

          }

          setAppliedBrands(selectedBrands)
          setAppliedLines(selectedLines)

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

    async function getFilterData() {

      try {

       let response = await api.get("/catalogo/filterData")

       setFilterDataManager({lines: response.data.lines, brands: response.data.brands})

      } catch(error: any) {

       console.log(error)

      }

    }

    useEffect(() => {

      getFilterData()

    }, [])

    function catalogueCounterHandler() {

      if(catalogueData.length === catalogueCounter.count.value * 40) {

        setCatalogueCounter(prev => ({

           ...prev,
           count: {value: prev.count.value + 1},
           status: true,

        }))

      } 

    }

    useEffect(() => {

      GetCatalogueData()

    }, [catalogueCounter.count])

    const { showFavoriteToast } = useToast();

    let [favoriteData, setFavoriteData] = useState<number[]>([])

    let [beingChangedFavoriteId, setBeingChangedFavoriteId] = useState<number>(-1)

    async function getFavoritesData() {

        try {

        let response = await api.get("/favorites")

        if(response) {

          setFavoriteData(response.data.map((data: arrivalsData) => data.id))

        }

        } catch(error) {

         setFavoriteData([])

        }

    }

    useEffect(() => {

      if(user) {

      getFavoritesData()

      }

    }, [user])

    async function deleteFavorite(id: number): Promise<boolean> {

      if(user) {

       try {

         let response = await api.delete("/favorites", {params: {id: id}})

         if(response) {

          getFavoritesData()

          return true

         } else {

          return false

         }

       } catch(error) {

         return false
        
       } finally {

        setTimeout(() => {setBeingChangedFavoriteId(-1)} , 500)

       }
       
      }

      return false

    }

    async function addFavorite(id: number) : Promise<boolean> {

      if(user) {

       try {

         let response = await api.post("/favorites", {}, {params: {id: id}})

        // -----------------------------------------------------------
        // las peticiones POST que solo tengan query (params) 
        // deben llevar el body vacio ( {} ) 
        // porque sino no entran en el server 
        // -----------------------------------------------------------

         if(response) {

          getFavoritesData()

          return true

         } else {

          return false

         }

       } catch(error) {

          return false
        
       } finally {

        setTimeout(() => {setBeingChangedFavoriteId(-1)} , 500)

       }

      }

      return false

    }


    useEffect(() => {

      if (catalogueData.length === catalogueCounter.max && catalogueData.length > 0) {

        setCatalogueCounter(prev => ({

           ...prev,
           status: false,

        }))

      }

    }, [catalogueData])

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

   useEffect(() => {

    const timeout = setTimeout(() => {

        setCatalogueData([]), setLocalLoading(true), setCatalogueCounter(prev => ({...prev,count: {value: 1},status: true,max: null}))
        GetCatalogueData()

    }, 500)

    return () => clearTimeout(timeout)

   }, [SearchBarManager])

  return (
    
    <div className="MainCatalogue">

       <div className="CatalogueTittle">CATALOGO</div>

       <div className="CatalogueSearchAndFilter">

         <div className="SearchBar">

            <img src={search} className="SearchInputLogo"></img>

            <input type="search" value={SearchBarManager} onChange={(e) => {setSearchBarManager(e.target.value)}} className="SearchInput" placeholder="Buscar"></input>

         </div>

         <div className="OpenFiltersButton"   ref={FilterButton} onClick={() => {setFilterActive(prev => !prev)}}>

           <button className="FilterButton"><img src={filter} className="FilterButtonLogo"></img><span className="ButtonFilterText">FILTROS</span><img src={down} className="FilterButtonLogo" style={{transform: FilterActive ? "rotateX(180deg)" : ""}}></img></button>

         </div>

       </div>

{FilterActive ?       <div className="FiltersMenu" ref={FilterMenu}>

         <div className="FilterOption">

            <div className="FilterOptionTittle">LINEA / CATEGORIA</div>

            <div className="ScrollableOptionContainer">

              {FilterDataManager.lines.map((data) => {return (<span className="FilterMenuUption"><input type="checkbox" value={data} checked={selectedLines.includes(data)} onChange={(e) => {setSelectedLines(preval => e.target.checked ? [...preval, data] : preval.filter(arr => arr !== data))}} className="SquareInput"></input>{data}</span>)})}

            </div>

         </div>

         <div className="FilterOption" style={{borderLeft: "2px solid #555555"}}>

            <div className="FilterOptionTittle">MARCA</div>

            <div className="ScrollableOptionContainer">

              {FilterDataManager.brands.map((data) => {return (<span className="FilterMenuUption"><input type="checkbox" value={data} checked={selectedBrands.includes(data)} onChange={(e) => {setSelectedBrands(preval => e.target.checked ? [...preval, data] : preval.filter(arr => arr !== data))}} className="SquareInput"></input>{data}</span>)})}

            </div>

         </div>

         <div className="OpenedFilterButtons">

              <button type="button" className="SelectedFilters" onClick={() => {setFilterActive(false), setCatalogueData([]), setLocalLoading(true), setCatalogueCounter(prev => ({...prev,count: {value: 1},status: true,max: null}))}}>APLICAR FILTROS</button>

         </div>
        
       </div> : ""}

       <div className="SelectedFilterSection">

         <div className="ActiveFiltersPanel">

           {appliedBrands.map(data => {return (<button type="button" className="DeleteFiltersQuickButton"><span className="DeleteFilterQuickButtonText">{data}</span><img className="DeleteFiltersQuickButtonLogo" onClick={() => {setSelectedBrands(prev => prev.filter(dataIn => dataIn !== data)), setCatalogueData([]), setLocalLoading(true), setCatalogueCounter(prev => ({...prev,count: {value: 1},status: true,max: null}))}} src={close}></img></button>)})}
           {appliedLines.map(data => {return (<button type="button" className="DeleteFiltersQuickButton"><span className="DeleteFilterQuickButtonText">{data}</span><img className="DeleteFiltersQuickButtonLogo" onClick={() => {setSelectedLines(prev => prev.filter(dataIn => dataIn !== data)), setCatalogueData([]), setLocalLoading(true), setCatalogueCounter(prev => ({...prev,count: {value: 1},status: true,max: null}))}} src={close}></img></button>)})}

         </div>

         <div className="CleanFiltersAndNuM">

          <button type="button" onClick={() => {setSelectedBrands([]), setSelectedLines([]), setCatalogueData([]), setLocalLoading(true), setCatalogueCounter(prev => ({...prev,count: {value: 1},status: true,max: null}))}} className="CleanFiltersQuickButton"><img className="CleanFiltersQuickButtonLogo" src={trash}></img>Limpiar filtros</button>

          {LocalLoading ? <span className="ResultsCount">Cargando...</span> : catalogueData.length ? <span className="ResultsCount">{catalogueCounter.status && "+"}{catalogueData.length} Resultados</span> : <span className="ResultsCount">Sin resultados</span>}

         </div>

       </div>

       {LocalLoading ? <div className="ResultsSection"> {[...catalogueData, ...Array.from({length: 40}, () => undefined)].map((data) => {

        if (data !== undefined) {

          return (

                <div className="CatalogueShowcasePostBox" onClick={() => {navegar(`/catalogo/${data.id}`)}} style={{backgroundImage: `url("${LastBack}")`}}>

{user ?                    <div className="CatalogueFavIconCont"><span className="material-symbols-outlined CatalogueFavIcon" style={{fontVariationSettings: favoriteData.includes(data.id) ? "'FILL' 1" : "'FILL' 0"}}>favorite</span></div> : ""
}
                    <div className="CatalogueDataImage">

                      <img className="CatalogueDataImageContainer" src={data?.img}></img>

                    </div>

                    <div className="CatalogueDataText">

                      <span className="CatalogueTextNAME">{data?.name}</span>

                      <span className="CatalogueTextBRAND">{data?.line}</span>

                      <span className="CatalogueTextPRICE">{new Intl.NumberFormat("es-AR", {style: "currency", currency: "ARS", maximumFractionDigits: 2,}).format(data.price)}</span>

                    </div>

                </div> 
                
              )

        } else {

        return (<div className="CatalogueLoadingShowcasePostBox" >

                <div className="CatalogueLoadingPic"></div>

                <div className="CatalogueLoadingName"></div>

                <div className="CatalogueLoadingBrand"></div>

                <div className="CatalogueLoadingPrice"></div>

              </div>) }

       })} </div> : catalogueData.length ? <div className="ResultsSection">

               {catalogueData.map((data) => {

                if(data.stock > 0) {

                  return (

                <div className="CatalogueShowcasePostBox" onClick={() => {navegar(`/catalogo/${data.id}`)}} style={{backgroundImage: `url("${LastBack}")`}}>

{user ? <div className="CatalogueFavIconCont"><span className="material-symbols-outlined CatalogueFavIcon" onClick={async (event) => {event.stopPropagation(); setBeingChangedFavoriteId(data.id); if(favoriteData.includes(data.id)) {const deleted : boolean = await deleteFavorite(Number(data.id)); if (deleted) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: false, FavTrueCartFalse: true})}} else {const uploaded : boolean = await addFavorite(Number(data.id)); if(uploaded) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: true, FavTrueCartFalse: true})}}}} style={{fontVariationSettings: favoriteData.includes(data.id) ? "'FILL' 1" : "'FILL' 0"}}>favorite</span></div> : ""
}

                 <div className="BeingDeletedIdPost" onClick={(event) => {event.stopPropagation()}} style={{width: "100%", height: "100%", backgroundColor: "rgb(4, 6, 5, 0.8)", position: "absolute", zIndex: 500, display: beingChangedFavoriteId === data.id ? "flex" : "none", cursor: "default" }}></div>
 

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
                  
                } else {

                  return (

                <div className="CatalogueShowcasePostBoxNOSTOCK" style={{backgroundImage: `url("${LastBack}")`}}>

{user ? <div className="CatalogueFavIconCont" style={{zIndex: "2"}}><span className="material-symbols-outlined CatalogueFavIcon" onClick={async (event) => {event.stopPropagation(); setBeingChangedFavoriteId(data.id); if(favoriteData.includes(data.id)) {const deleted : boolean = await deleteFavorite(Number(data.id)); if (deleted) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: false, FavTrueCartFalse: true})}} else {const uploaded : boolean = await addFavorite(Number(data.id)); if(uploaded) {showFavoriteToast({carName: data.name, carPic: data.img, addTrueRemoveFalse: true, FavTrueCartFalse: true})}}}} style={{fontVariationSettings: favoriteData.includes(data.id) ? "'FILL' 1" : "'FILL' 0"}}>favorite</span></div> : ""
}

                 <div className="BeingDeletedIdPost" onClick={(event) => {event.stopPropagation()}} style={{width: "100%", height: "100%", backgroundColor: "rgb(4, 6, 5, 0.8)", position: "absolute", zIndex: 500, display: beingChangedFavoriteId === data.id ? "flex" : "none", cursor: "default" }}></div>

                    <div className="NoStockBack">
                      
                      <div className="NoStockTextContainer">
                        
                        <span className="NoStockText">SIN STOCK</span>

                      </div>  
                       
                    </div>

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
               }

                }

)}

       </div> :  
       
       <div className="NoResultsSection">

         <img src={noResults} className="NoResultsLogo"></img>

         <span className="NoResultsText" style={{color: "#FFFFFF", cursor: "default"}}>NO SE ENCONTRARON</span>

         <span className="NoResultsText" style={{color: "#E60410", marginTop: "4px", cursor: "default"}}>RESULTADOS</span>

       </div>

       }

{catalogueCounter.status && catalogueData.length && !LocalLoading ? <div className="CataloguePaginator">

         <button type="button" className="ButtonMoreCatalogue" onClick={() => {catalogueCounterHandler(), setLocalLoading(true)}}><div className="ButtonMoreCatalogueText">MAS RESULTADOS{screen === "PC" ? <div className="AnimBlockMoreCatalogue"></div> : ""}</div></button>

       </div> : ""}

    </div>

  )

}

export default Catalogue