import { Helmet } from 'react-helmet-async'
import { About as AboutSec, Org } from '../components/Sections'
import { useLang } from '../context/LanguageContext'
export default function About() {
  const { t } = useLang()
  return <div className="pt-16"><Helmet><title>{t.nav_about} | {t.brand}</title><meta name="description" content={t.about_p} /></Helmet><AboutSec /><Org /></div>
}
