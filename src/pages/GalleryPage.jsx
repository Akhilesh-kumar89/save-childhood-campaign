import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Gallery from '../components/Gallery'
import SectionTitle from '../components/SectionTitle'
import { useLang } from '../context/LanguageContext'
export default function GalleryPage() {
  const { t } = useLang(); const [bad, setBad] = useState({})
  return <div className="pt-16"><Helmet><title>{t.gal_t} | {t.brand}</title></Helmet>
    <section className="section"><SectionTitle title={t.gal_t} sub={t.gal_p} /><Gallery /></section>
    <section className="section pt-0"><SectionTitle title={t.mat_t} />
      <div className="grid gap-6 md:grid-cols-2">{[1, 2].map((n) => bad[n]
        ? <p key={n} className="card text-center text-sm opacity-80">{t.mat_missing}</p>
        : <img key={n} src={`/pamphlet-${n}.jpeg`} alt={`${t.hero_title} — ${t.mat_t} ${n}`} loading="lazy" onError={() => setBad((b) => ({ ...b, [n]: 1 }))} className="w-full rounded-2xl bg-white object-contain shadow-xl" />)}</div></section></div>
}
