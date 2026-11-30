import { Helmet } from 'react-helmet-async'
import ContactForm from '../components/ContactForm'
import SectionTitle from '../components/SectionTitle'
import { ContactInfo } from '../components/Sections'
import { useLang } from '../context/LanguageContext'
import { CONTACT } from '../data/campaignData'
export default function Contact() {
  const { t } = useLang()
  return <div className="pt-16"><Helmet><title>{t.contact_t} | {t.brand}</title><meta name="description" content={t.contact_p} /></Helmet>
    <section className="section"><SectionTitle title={t.contact_t} sub={t.contact_p} />
      <div className="grid gap-8 lg:grid-cols-2"><ContactForm /><ContactInfo /></div>
      <h3 className="mb-4 mt-12 text-xl font-bold">{t.map_t}</h3>
      <iframe title={t.map_t} loading="lazy" className="h-80 w-full rounded-3xl border-0 shadow-lg" src={`https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`} /></section></div>
}
