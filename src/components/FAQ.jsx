import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'
import { faqs } from '../data/campaignData'
export default function FAQ() {
  const { L } = useLang(); const [o, setO] = useState(0)
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((f, i) => (
        <div key={i} className="card !p-0 overflow-hidden">
          <button onClick={() => setO(o === i ? -1 : i)} aria-expanded={o === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-semibold">
            {L(f.q)}<ChevronDown className={`shrink-0 transition ${o === i ? 'rotate-180' : ''}`} />
          </button>
          <AnimatePresence initial={false}>
            {o === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-5 pb-5 opacity-80">{L(f.a)}</motion.p>}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
