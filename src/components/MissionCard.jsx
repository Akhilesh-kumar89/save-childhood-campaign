import { motion } from 'framer-motion'
import { useLang } from '../context/LanguageContext'
export default function MissionCard({ item, i }) {
  const { L } = useLang(); const Icon = item.icon
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} whileHover={{ y: -4 }} className="card flex items-start gap-4">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy text-saffron dark:bg-saffron dark:text-navy"><Icon size={24} /></span>
      <p className="pt-2 font-semibold">{L(item.t)}</p>
    </motion.div>
  )
}
