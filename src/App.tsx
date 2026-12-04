import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import SurrealCosmicBackground from './components/SurrealCosmicBackground'
import FloatingSocialDock from './components/FloatingSocialDock'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import EventsPage from './pages/EventsPage'
import EcosystemPage from './pages/EcosystemPage'
import TeamPage from './pages/TeamPage'
import GalleryPage from './pages/GalleryPage'
import ContactPage from './pages/ContactPage'

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <SurrealCosmicBackground />
      <FloatingSocialDock />
      <Navbar />
      <ScrollToTop />
      <main className="page-content" id="main-content" role="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/ecosystem" element={<EcosystemPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
