import { Helmet } from 'react-helmet-async'
import { Problems, Stats, Mission, Solutions, Activities } from '../components/Sections'
import FAQ from '../components/FAQ'
import SectionTitle from '../components/SectionTitle'
import { useLang } from '../context/LanguageContext'
export default function Campaign() {
  const { t } = useLang()
  return <div className="pt-16"><Helmet><title>{t.prob_t} | {t.brand}</title><meta name="description" content={t.mission_t} /></Helmet>
    <Problems /><Stats /><Mission /><Solutions /><Activities /><section className="section"><SectionTitle title={t.faq_t} /><FAQ /></section></div>
}
