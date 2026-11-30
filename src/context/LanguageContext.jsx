import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from '../data/translations'
const Ctx = createContext()
export const useLang = () => useContext(Ctx)
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'hi')
  useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang }, [lang])
  // t: UI strings; L: pick the active language from a {hi,en} object
  const value = { lang, setLang, t: translations[lang], L: (o) => o[lang] }
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
