import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { motion, useScroll, useSpring } from 'framer-motion'
export default function ScrollToTop() {
  const { pathname, hash } = useLocation(); const { t } = useLang(); const [show, setShow] = useState(false)
  const { scrollYProgress } = useScroll(); const w = useSpring(scrollYProgress)
  useEffect(() => {
    if (hash) setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 150)
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  useEffect(() => { const f = () => setShow(window.scrollY > 600); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  return (<>
    <motion.div style={{ scaleX: w }} className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-crimson to-saffron" />
    {show && <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label={t.top} className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-navy text-white shadow-xl hover:bg-crimson"><ArrowUp /></button>}
  </>)
}
