import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'
export default function ProblemCard({ item, i }) {
  const { L, t } = useLang(); const [open, setOpen] = useState(false); const Icon = item.icon
  return (
    <motion.article initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay: (i % 3) * 0.1 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-xl shadow-slate-200/70 ring-1 ring-slate-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-[#141d3a] dark:shadow-none dark:ring-white/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={item.img} alt={L(item.t)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-white text-crimson shadow-lg"><Icon size={22} /></span>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl">{L(item.t)}</h3>
        <p className="mt-2 opacity-80">{L(item.d)}</p>
        <AnimatePresence initial={false}>{open && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mt-3 overflow-hidden rounded-xl bg-saffron/10 px-3 py-2 text-sm">{L(item.m)}</motion.p>}</AnimatePresence>
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="mt-4 font-semibold text-crimson hover:underline">{open ? t.less : t.learn} →</button>
      </div>
    </motion.article>
  )
}
