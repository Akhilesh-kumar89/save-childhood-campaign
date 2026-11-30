import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Loader from './components/Loader'
import ScrollToTop from './components/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'
import About from './pages/About'
import Campaign from './pages/Campaign'
import GalleryPage from './pages/GalleryPage'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
export default function App() {
  const loc = useLocation(); const [loading, setLoading] = useState(true)
  useEffect(() => { const id = setTimeout(() => setLoading(false), 900); return () => clearTimeout(id) }, [])
  return (<>
    <AnimatePresence>{loading && <Loader />}</AnimatePresence>
    <Navbar /><ScrollToTop /><WhatsAppButton />
    <motion.main key={loc.pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
      <Routes location={loc}>
        <Route path="/" element={<Home />} /><Route path="/about" element={<About />} /><Route path="/campaign" element={<Campaign />} />
        <Route path="/gallery" element={<GalleryPage />} /><Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<NotFound legal="privacy" />} /><Route path="/terms" element={<NotFound legal="terms" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </motion.main>
    <Footer />
  </>)
}
