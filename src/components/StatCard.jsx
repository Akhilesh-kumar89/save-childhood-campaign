import useCountUp from '../hooks/useCountUp'
import { useLang } from '../context/LanguageContext'
export default function StatCard({ item }) {
  const { L, lang } = useLang(); const [ref, v] = useCountUp(item.v)
  return (
    <div ref={ref} className="card text-center">
      <div className="font-head text-4xl font-extrabold text-saffron sm:text-5xl">{v.toLocaleString(lang === 'hi' ? 'en-IN' : 'en-US')}</div>
      <p className="mt-2 text-sm opacity-80">{L(item.t)}</p>
    </div>
  )
}
