import { motion } from 'framer-motion'
export default function SectionTitle({ title, sub, id, center = true }) {
  return (
    <motion.div id={id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className={`mb-8 scroll-mt-24 sm:mb-12 ${center ? 'text-center' : ''}`}>
      <h2 className="text-2xl sm:text-4xl">{title}</h2>
      <div className={`mt-3 h-1.5 w-20 rounded-full bg-gradient-to-r from-crimson to-saffron ${center ? 'mx-auto' : ''}`} />
      {sub && <p className="mx-auto mt-4 max-w-2xl opacity-80">{sub}</p>}
    </motion.div>
  )
}
