import { Languages } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang()
  return <button onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')} className="btn-ghost !px-4 !py-2 text-base" aria-label="Switch language"><Languages size={16} />{t.lang_btn}</button>
}
