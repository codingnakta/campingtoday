import Header from './pages/Header'
import HeroPage from './pages/HeroPage'
import AboutPage from './pages/AboutPage'
import SiteLayoutPage from './pages/SiteLayoutPage'
import SiteMapPage from './pages/SiteMapPage'
import FacilitiesPage from './pages/FacilitiesPage'
import DirectionsPage from './pages/DirectionsPage'
import Footer from './pages/Footer'

function App() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <HeroPage />
        <AboutPage />
        <SiteLayoutPage />
        <SiteMapPage />
        <FacilitiesPage />
        <DirectionsPage />
      </main>
      <Footer />
    </>
  )
}

export default App
