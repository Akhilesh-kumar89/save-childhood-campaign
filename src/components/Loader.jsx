import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
export default function Loader() {
  return <motion.div exit={{ opacity: 0 }} className="fixed inset-0 z-[100] grid place-items-center bg-cream dark:bg-[#0b1226]" role="status" aria-label="Loading">
    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.2 }} className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-crimson to-saffron text-white"><BookOpen size={40} /></motion.div></motion.div>
}
