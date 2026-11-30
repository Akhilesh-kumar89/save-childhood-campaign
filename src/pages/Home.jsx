import { Helmet } from 'react-helmet-async'
import Hero from '../components/Hero'
import { About, Problems, Stats, Mission, Solutions, Activities, Newsletter } from '../components/Sections'
import FAQ from '../components/FAQ'
import SectionTitle from '../components/SectionTitle'
import { useLang } from '../context/LanguageContext'
export default function Home() {
  const { t } = useLang()
  return (<>
    <Helmet><title>{t.hero_title}</title><meta name="description" content={`${t.hero_sub} ${t.hero_text}`} /><meta property="og:title" content={t.hero_title} /></Helmet>
    <Hero /><About /><Problems /><Stats /><Mission /><Solutions /><Activities />
    <section className="section"><SectionTitle title={t.faq_t} /><FAQ /></section><Newsletter />
  </>)
}
