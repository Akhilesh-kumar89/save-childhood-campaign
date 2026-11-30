import { useState } from 'react'
import { motion } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Share2, Send, Phone, MapPin } from 'lucide-react'
import { FaFacebook } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import SectionTitle from './SectionTitle'
import ProblemCard from './ProblemCard'
import MissionCard from './MissionCard'
import StatCard from './StatCard'
import { useLang } from '../context/LanguageContext'
import { aboutPoints, problems, stats, mission, solutions, activities, orgs, CONTACT } from '../data/campaignData'

export const About = () => { const { t, L } = useLang(); return (
  <section className="section"><SectionTitle title={t.about_t} sub={t.about_p} />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{aboutPoints.map(({ icon: I, t: x }, i) => (
      <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="card flex items-center gap-4"><I className="text-crimson" size={30} /><span className="font-semibold">{L(x)}</span></motion.div>))}</div></section>) }

export const Problems = () => { const { t } = useLang(); return (
  <section className="section" id="problems"><SectionTitle title={t.prob_t} />
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{problems.map((p, i) => <ProblemCard key={i} item={p} i={i} />)}</div></section>) }

export const Stats = () => { const { t, L } = useLang(); const data = stats.map((s) => ({ name: L(s.t), v: s.v })).filter((_, i) => i > 0)
  return (
  <section className="bg-navy py-14 text-white sm:py-20"><div className="mx-auto max-w-7xl px-4 sm:px-6">
    <SectionTitle title={t.stats_t} />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5 [&_.card]:bg-white/10 [&_.card]:ring-white/10">{stats.map((s, i) => <StatCard key={i} item={s} />)}</div>
    <div className="mt-10 rounded-3xl bg-white/5 p-5"><h3 className="mb-4 font-bold">{t.chart_t}</h3>
      <div className="overflow-x-auto"><div className="h-72 min-w-[520px]" role="img" aria-label={t.chart_t}><ResponsiveContainer><BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
        <XAxis type="number" stroke="#cbd5e1" /><YAxis type="category" dataKey="name" width={150} stroke="#cbd5e1" tick={{ fontSize: 12 }} />
        <Tooltip contentStyle={{ background: '#0f1b3d', border: 'none', color: '#fff' }} />
        <Bar dataKey="v" radius={8}>{data.map((_, i) => <Cell key={i} fill={['#f59e0b', '#22c55e', '#38bdf8', '#fbbf24'][i % 4]} />)}</Bar></BarChart></ResponsiveContainer></div></div></div>
    <p className="mt-6 rounded-xl bg-saffron/15 p-4 text-sm text-amber-100">{t.stats_note}</p></div></section>) }

export const Mission = () => { const { t } = useLang(); return (
  <section className="section"><SectionTitle id="mission" title={t.mission_t} />
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{mission.map((m, i) => <MissionCard key={i} item={m} i={i} />)}</div></section>) }

export const Solutions = () => { const { t, L } = useLang(); return (
  <section className="section"><SectionTitle id="solutions" title={t.sol_t} />
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{solutions.map(({ icon: I, t: x }, i) => (
      <motion.div key={i} whileHover={{ y: -5 }} className="card text-center"><I className="mx-auto mb-3 text-saffron" size={34} /><p className="font-semibold">{L(x)}</p></motion.div>))}</div>
    <Cta /></section>) }

export const Cta = () => { const { t, lang } = useLang(); const [msg, setMsg] = useState('')
  const share = async () => { const d = { title: t.hero_title, text: t.hero_sub, url: window.location.origin }
    try { if (navigator.share) await navigator.share(d); else { await navigator.clipboard.writeText(d.url); setMsg(t.copied); setTimeout(() => setMsg(''), 2500) } } catch {} }
  return (
  <div className="mt-14 rounded-[2rem] bg-gradient-to-r from-crimson to-saffron p-10 text-center text-white shadow-2xl">
    <h3 className="text-2xl font-extrabold sm:text-3xl">{t.cta_t}</h3><p className="mx-auto mt-3 max-w-xl">{t.cta_p}</p>
    <div className="mt-6 flex flex-wrap justify-center gap-4"><Link to="/contact" className="btn bg-white text-crimson hover:scale-105">{t.join}</Link>
      <button onClick={share} className="btn border-2 border-white/80 hover:bg-white/15"><Share2 size={18} />{t.share}</button></div>
    <p role="status" className="mt-3 h-5 text-sm">{msg}</p></div>) }

export const Activities = () => { const { t, L } = useLang(); return (
  <section className="section"><SectionTitle title={t.act_t} />
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">{activities.map(({ icon: I, t: x, img }, i) => (
      <motion.figure key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.5, delay: (i % 4) * 0.08 }} whileHover={{ y: -6 }}
        className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-lg shadow-slate-300/60">
        <img src={img} alt={L(x)} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4 pt-10 font-bold text-white"><I size={20} className="shrink-0 text-saffron" />{L(x)}</figcaption>
      </motion.figure>))}</div></section>) }

export const Org = () => { const { t, L } = useLang(); return (
  <section className="section"><SectionTitle title={t.org_t} sub={t.org_p} />
    <div className="grid gap-5 md:grid-cols-3">{orgs.map((o, i) => <div key={i} className="card text-center text-lg font-bold">{L(o)}</div>)}</div>
    <p className="mt-6 text-center"><MapPin className="mr-1 inline text-crimson" size={18} /><b>{t.address_l}:</b> {t.address}</p></section>) }

export const Newsletter = () => { const { t } = useLang(); const [e, setE] = useState(''); const [ok, setOk] = useState(false)
  return (
  <section className="section !py-10"><form onSubmit={(ev) => { ev.preventDefault(); setOk(true); setE('') }} className="card mx-auto max-w-2xl text-center">
    <h3 className="mb-4 text-xl font-bold">{t.news_t}</h3>
    <div className="flex flex-col gap-3 sm:flex-row"><input required type="email" value={e} onChange={(x) => setE(x.target.value)} placeholder={t.news_ph} aria-label={t.news_ph} className="input" /><button className="btn-primary"><Send size={16} />{t.news_btn}</button></div>
    {ok && <p role="status" className="mt-3 text-green-700 dark:text-green-400">{t.news_ok}</p>}</form></section>) }

export const ContactInfo = () => { const { t } = useLang(); return (
  <div className="space-y-4"><div className="card flex items-center gap-4"><Phone className="text-crimson" /><div><p className="text-sm opacity-70">{t.phone_l}</p><a className="font-bold" href={`tel:+91${CONTACT.phone}`}>{CONTACT.phone}</a></div></div>
    <div className="card flex items-center gap-4"><FaFacebook className="text-crimson" size={22} /><div><p className="text-sm opacity-70">{t.fb_l}</p><a className="font-bold" href={CONTACT.facebook} target="_blank" rel="noreferrer">jagruknagrikmanchup</a></div></div>
    <div className="card flex items-center gap-4"><MapPin className="text-crimson" /><div><p className="text-sm opacity-70">{t.address_l}</p><p className="font-bold">{t.address}</p></div></div>
    <a className="btn-primary w-full" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">{t.wa_btn}</a></div>) }
