import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { BookOpen, ArrowUp } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import { CONTACT, activities } from '../data/campaignData'
import { links } from './Navbar'
export default function Footer() {
  const { t, L } = useLang(); const soc = 'grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-saffron hover:text-navy'
  return (
    <footer className="bg-navy text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        <div><div className="flex items-center gap-2 font-head text-lg font-extrabold text-white"><BookOpen className="text-saffron" />{t.brand}</div><p className="mt-3 text-sm opacity-80">{t.f_desc}</p>
          <div className="mt-4 flex gap-2">
            <a className={soc} href={CONTACT.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            {CONTACT.instagram && <a className={soc} href={CONTACT.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>}
            <a className={soc} href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a></div></div>
        <div><h3 className="mb-3 font-bold text-white">{t.f_links}</h3><ul className="space-y-2 text-sm">{links(t).map(([to, l]) => <li key={to}><Link className="hover:text-saffron" to={to}>{l}</Link></li>)}</ul></div>
        <div><h3 className="mb-3 font-bold text-white">{t.f_acts}</h3><ul className="space-y-2 text-sm">{activities.slice(0, 6).map((a) => <li key={a.t.en}>{L(a.t)}</li>)}</ul></div>
        <div><h3 className="mb-3 font-bold text-white">{t.f_contact}</h3><ul className="space-y-2 text-sm"><li>{t.address}</li><li>📞 {CONTACT.phone}</li><li>Facebook: jagruknagrikmanchup</li></ul></div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} {t.brand}. {t.rights}.</p>
          <div className="flex gap-4"><Link to="/privacy" className="hover:text-saffron">{t.privacy}</Link><Link to="/terms" className="hover:text-saffron">{t.terms}</Link></div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-1 hover:text-saffron"><ArrowUp size={16} />{t.top}</button>
        </div>
      </div>
    </footer>
  )
}
