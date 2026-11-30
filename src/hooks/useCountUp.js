import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
export default function useCountUp(target, ms = 1800) {
  const ref = useRef(null); const inView = useInView(ref, { once: true }); const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf, s
    const step = (t) => { s ??= t; const p = Math.min((t - s) / ms, 1); setV(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(step) }
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf)
  }, [inView, target, ms])
  return [ref, v]
}
