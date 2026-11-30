import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useLang } from '../context/LanguageContext'
export default function NotFound({ legal }) {
  const { t } = useLang()
  const title = legal === 'privacy' ? t.privacy : legal === 'terms' ? t.terms : t.nf_t
  const body = legal === 'privacy' ? t.priv_p : legal === 'terms' ? t.terms_p : t.nf_p
  return <div className="grid min-h-[80vh] place-items-center px-4 pt-20 text-center"><Helmet><title>{title}</title></Helmet>
    <div>{!legal && <p className="font-head text-8xl font-extrabold text-crimson">404</p>}<h1 className="mt-2 text-3xl font-bold">{title}</h1><p className="mx-auto mt-3 max-w-lg opacity-80">{body}</p><Link to="/" className="btn-primary mt-6">{t.home_btn}</Link></div></div>
}
