import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import LandPag from './components/LandPag'
import LastArrivals from './components/LastArrivals'
import Questions from './components/Questions'
import Footer from './components/Footer'
import Catalogue from './components/Catalogue'
import { ScrollProvider } from './customHooks/useScroll'
import ScrollToTop from './customHooks/ScrollToTop'
import Product from './components/Product'
import Favoritos from './components/Favoritos'
import Carrito from './components/Carrito'
import { AuthProvider } from './customHooks/authContext'
import LoadingToUser from './components/LoadingToUser'
import ProtectedRoutes from './customHooks/protectedRoutes'
// import AddedFavorite from './components/AddedFavorite'
import { ToastProvider } from './customHooks/AddedFavoriteContext'

function App() {

  return (
    
    <BrowserRouter>

    <AuthProvider>

    <LoadingToUser />
  

      <ScrollProvider>
      <ScrollToTop /> 

      <ToastProvider>

        <Routes>

          <Route path='/' element={[<NavBar />, <LandPag />, <LastArrivals />, <Questions />, <Footer />]} />
          <Route path='/catalogo' element={[<NavBar />, <Catalogue />, <Footer />]} />
          <Route path='/informacion' element={[<NavBar />]} />
          <Route path='/catalogo/:productId' element={[<NavBar />, <Product />, <Footer />]} />

          <Route element={<ProtectedRoutes />}>

          <Route path='/favoritos' element={[<NavBar />, <Favoritos />, <Footer />]}></Route>
          <Route path='/favoritos/:productId' element={[<NavBar />, <Product />, <Footer />]}></Route>
          <Route path='/carrito' element={[<NavBar />, <Carrito />]}></Route>

          </Route>

          <Route element={<ProtectedRoutes allowedRole='admin' />}>

          <Route path='/admin-panel' element={[<NavBar />]}></Route>

          </Route>

        </Routes>

      </ToastProvider>
      </ScrollProvider>

      </AuthProvider>
      
      </BrowserRouter>

  )
}

export default App
