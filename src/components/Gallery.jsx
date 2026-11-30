import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { gallery, galleryCats } from '../data/campaignData'
export default function Gallery() {
  const { L, t } = useLang(); const [cat, setCat] = useState('all'); const [open, setOpen] = useState(null)
  const items = gallery.filter((g) => cat === 'all' || g.cat === cat)
  const chips = [{ id: 'all', t: { hi: t.all, en: t.all } }, ...galleryCats]
  return (<>
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {chips.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c.id ? 'bg-crimson text-white shadow-lg shadow-crimson/30' : 'bg-white ring-1 ring-slate-200 hover:ring-crimson dark:bg-[#141d3a]'}`}>{L(c.t)}</button>)}
    </div>
    <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence>{items.map((g) => (
        <motion.button layout key={g.src} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} onClick={() => setOpen(g)} className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg">
          <img src={g.src} alt={L(g.t)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-left font-bold text-white">{L(g.t)}</span>
        </motion.button>))}</AnimatePresence>
    </motion.div>
    <AnimatePresence>{open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)} className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4" role="dialog" aria-modal="true">
      <button className="absolute right-4 top-4 text-white" aria-label="Close"><X size={32} /></button>
      <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={open.src} alt={L(open.t)} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-3xl rounded-3xl bg-white object-contain" />
    </motion.div>}</AnimatePresence>
  </>)
}
