import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Smartphone, BookOpen } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
const wrap = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } } }
const up = { hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }
export default function Hero() {
  const { t } = useLang(); const parts = t.hero_title.split(/(?<=!)\s+/)
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-crimson/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-saffron/15 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-24 sm:px-6 sm:pt-28 lg:grid-cols-2 lg:gap-14 lg:pb-20 lg:pt-32">
        <motion.div variants={wrap} initial="hidden" animate="show">
          <h1 className="text-3xl sm:text-5xl xl:text-6xl">
            <motion.span variants={up} className="block">{parts[0]}</motion.span>
            <motion.span variants={up} className="block bg-gradient-to-r from-crimson to-saffron bg-clip-text text-transparent">{parts[1]}</motion.span>
          </h1>
          <motion.p variants={up} className="mt-5 text-lg font-bold sm:text-xl">{t.hero_sub}</motion.p>
          <motion.p variants={up} className="mt-2 font-semibold text-crimson">{t.hero_sub2}</motion.p>
          <motion.p variants={up} className="mt-4 max-w-xl text-base opacity-80 sm:text-lg">{t.hero_text}</motion.p>
          <motion.div variants={up} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link to="/contact" className="btn-primary">{t.join}</Link>
            <Link to="/campaign#mission" className="btn-ghost">{t.explore}</Link>
          </motion.div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.9, rotate: -2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }}>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} className="relative overflow-hidden rounded-[1.75rem] shadow-2xl shadow-navy/20 ring-1 ring-navy/10 sm:rounded-[2.25rem]">
            <img src="/images/hero.svg" alt={`${t.screen_side} / ${t.free_side}`} className="aspect-[10/7] w-full object-cover" />
            <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur sm:text-sm"><Smartphone size={14} />{t.screen_side}</span>
            <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-crimson backdrop-blur sm:text-sm"><BookOpen size={14} />{t.free_side}</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
