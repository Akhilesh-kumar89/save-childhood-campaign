import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'
import { useLang } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'
import logo from '../assets/logo.png'

export const links = (t) => [
  ['/', t.nav_home],
  ['/about', t.nav_about],
  ['/campaign', t.nav_problems],
  ['/campaign#mission', t.nav_mission],
  ['/campaign#solutions', t.nav_solutions],
  ['/gallery', t.nav_gallery],
  ['/contact', t.nav_contact]
]

export default function Navbar() {
  const { t } = useLang()
  const { dark, toggle } = useTheme()
  const [open, setOpen] = useState(false)

  const cls = ({ isActive }) =>
    `rounded-full px-3 py-2 text-base font-semibold transition-all duration-300 hover:text-crimson ${
      isActive ? 'text-crimson' : ''
    }`

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/5 bg-cream/80 backdrop-blur-lg dark:bg-[#0b1226]/80 dark:border-white/10">

      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Main"
      >

        {/* LOGO SECTION */}
        <Link
          to="/"
          className="group flex items-center gap-3 font-head font-extrabold"
          onClick={() => setOpen(false)}
        >

          {/* Large Animated Logo */}
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center">

            {/* Rotating Dotted Border */}
            <div className="absolute inset-0 rounded-full border-[2px] border-dashed border-orange-500 animate-[spin_8s_linear_infinite] transition-all duration-300 group-hover:border-red-600 group-hover:animate-[spin_2s_linear_infinite]"></div>

            {/* Gradient Background */}
            <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 shadow-xl shadow-orange-500/40 transition-all duration-300 group-hover:scale-110 group-hover:shadow-red-500/50"></div>

            {/* Logo Image */}
            <img
              src={logo}
              alt="Save Childhood Campaign Logo"
              className="relative z-10 h-[68px] w-[68px] rounded-full bg-white object-contain p-0.5 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3"
            />

          </div>

          {/* Brand Name */}
          <span className="hidden text-lg leading-tight transition-colors duration-300 group-hover:text-red-500 sm:block">
            {t.brand}
          </span>

        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center xl:flex">
          {links(t).map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end
              className={cls}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* RIGHT SIDE ACTIONS */}
        <div className="flex items-center gap-2">

          <LanguageSwitcher />

          {/* Dark / Light Mode */}
          <button
            onClick={toggle}
            aria-label={t.theme}
            className="grid h-10 w-10 place-items-center rounded-full transition-all duration-300 hover:bg-navy/10 hover:rotate-12 dark:hover:bg-white/10"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Join Campaign */}
          <Link
            to="/contact"
            className="btn-primary hidden !py-2 text-base 2xl:inline-flex"
          >
            {t.join}
          </Link>

          {/* Mobile Menu */}
          <button
            className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-navy/10 dark:hover:bg-white/10 xl:hidden"
            onClick={() => setOpen(!open)}
            aria-label={t.menu}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>
      </nav>

      {/* MOBILE NAVIGATION */}
      {open && (
        <div className="space-y-1 border-t border-navy/5 bg-cream p-4 dark:bg-[#0b1226] xl:hidden">

          {links(t).map(([to, label]) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-3 py-3 text-lg font-semibold transition-all duration-300 hover:bg-orange-500/10 hover:text-red-500"
            >
              {label}
            </Link>
          ))}

          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-2 w-full"
          >
            {t.join}
          </Link>

        </div>
      )}

    </header>
  )
}




// import { useState } from 'react'
// import { Link, NavLink } from 'react-router-dom'
// import { Menu, X, Sun, Moon } from 'lucide-react'
// import LanguageSwitcher from './LanguageSwitcher'
// import { useLang } from '../context/LanguageContext'
// import { useTheme } from '../context/ThemeContext'
// import logo from '../assets/logo.png'

// export const links = (t) => [
//   ['/', t.nav_home],
//   ['/about', t.nav_about],
//   ['/campaign', t.nav_problems],
//   ['/campaign#mission', t.nav_mission],
//   ['/campaign#solutions', t.nav_solutions],
//   ['/gallery', t.nav_gallery],
//   ['/contact', t.nav_contact]
// ]

// export default function Navbar() {
//   const { t } = useLang()
//   const { dark, toggle } = useTheme()
//   const [open, setOpen] = useState(false)

//   const cls = ({ isActive }) =>
//     `rounded-full px-3 py-2 text-base font-semibold transition-all duration-300 hover:text-crimson ${
//       isActive ? 'text-crimson' : ''
//     }`

//   return (
//     <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/5 bg-cream/80 backdrop-blur-lg dark:bg-[#0b1226]/80 dark:border-white/10">

//       <nav
//         className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6"
//         aria-label="Main"
//       >

//         {/* LOGO SECTION */}
//         <Link
//           to="/"
//           className="group flex items-center gap-3 font-head font-extrabold"
//           onClick={() => setOpen(false)}
//         >

//           {/* Animated Logo Container */}
//           <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">

//             {/* Rotating Dotted Border */}
//             <div className="absolute inset-0 rounded-full border-[2px] border-dashed border-orange-500 animate-[spin_8s_linear_infinite] transition-all duration-300 group-hover:border-red-600 group-hover:animate-[spin_2s_linear_infinite]"></div>

//             {/* Gradient Background */}
//             <div className="absolute inset-[5px] rounded-full bg-gradient-to-br from-orange-400 via-red-500 to-pink-600 shadow-lg shadow-orange-500/30 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-red-500/50"></div>

//             {/* Logo Image */}
//             <img
//               src={logo}
//               alt="Save Childhood Campaign Logo"
//               className="relative z-10 h-11 w-11 rounded-full bg-white object-contain p-0.5 transition-all duration-300 group-hover:scale-125 group-hover:-rotate-3"
//             />

//           </div>

//           {/* Brand Name */}
//           <span className="hidden text-lg leading-tight transition-colors duration-300 group-hover:text-red-500 sm:block">
//             {t.brand}
//           </span>

//         </Link>

//         {/* DESKTOP NAVIGATION */}
//         <div className="hidden items-center xl:flex">

//           {links(t).map(([to, label]) => (
//             <NavLink
//               key={to}
//               to={to}
//               end
//               className={cls}
//             >
//               {label}
//             </NavLink>
//           ))}

//         </div>

//         {/* RIGHT SIDE ACTIONS */}
//         <div className="flex items-center gap-2">

//           {/* Language Switcher */}
//           <LanguageSwitcher />

//           {/* Dark / Light Mode */}
//           <button
//             onClick={toggle}
//             aria-label={t.theme}
//             className="grid h-10 w-10 place-items-center rounded-full transition-all duration-300 hover:bg-navy/10 hover:rotate-12 dark:hover:bg-white/10"
//           >
//             {dark ? <Sun size={18} /> : <Moon size={18} />}
//           </button>

//           {/* Join Campaign Button */}
//           <Link
//             to="/contact"
//             className="btn-primary hidden !py-2 text-base 2xl:inline-flex"
//           >
//             {t.join}
//           </Link>

//           {/* Mobile Menu Button */}
//           <button
//             className="grid h-10 w-10 place-items-center rounded-full transition hover:bg-navy/10 dark:hover:bg-white/10 xl:hidden"
//             onClick={() => setOpen(!open)}
//             aria-label={t.menu}
//             aria-expanded={open}
//           >
//             {open ? <X size={22} /> : <Menu size={22} />}
//           </button>

//         </div>

//       </nav>

//       {/* MOBILE NAVIGATION */}
//       {open && (
//         <div className="space-y-1 border-t border-navy/5 bg-cream p-4 dark:bg-[#0b1226] xl:hidden">

//           {links(t).map(([to, label]) => (
//             <Link
//               key={to}
//               to={to}
//               onClick={() => setOpen(false)}
//               className="block rounded-xl px-3 py-3 text-lg font-semibold transition-all duration-300 hover:bg-orange-500/10 hover:text-red-500"
//             >
//               {label}
//             </Link>
//           ))}

//           <Link
//             to="/contact"
//             onClick={() => setOpen(false)}
//             className="btn-primary mt-2 w-full"
//           >
//             {t.join}
//           </Link>

//         </div>
//       )}

//     </header>
//   )
// }

//===========================================================================================
// import { useState } from 'react'
// import { Link, NavLink } from 'react-router-dom'
// import { Menu, X, Sun, Moon, BookOpen } from 'lucide-react'
// import LanguageSwitcher from './LanguageSwitcher'
// import { useLang } from '../context/LanguageContext'
// import { useTheme } from '../context/ThemeContext'
// export const links = (t) => [['/', t.nav_home], ['/about', t.nav_about], ['/campaign', t.nav_problems], ['/campaign#mission', t.nav_mission], ['/campaign#solutions', t.nav_solutions], ['/gallery', t.nav_gallery], ['/contact', t.nav_contact]]
// export default function Navbar() {
//   const { t } = useLang(); const { dark, toggle } = useTheme(); const [open, setOpen] = useState(false)
//   const cls = ({ isActive }) => `rounded-full px-3 py-2 text-base font-semibold transition hover:text-crimson ${isActive ? 'text-crimson' : ''}`
//   return (
//     <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/5 bg-cream/80 backdrop-blur-lg dark:bg-[#0b1226]/80 dark:border-white/10">
//       <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Main">
//         <Link to="/" className="flex items-center gap-2 font-head font-extrabold" onClick={() => setOpen(false)}>
//           <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-crimson to-saffron text-white"><BookOpen size={22} /></span>
//           <span className="hidden text-lg leading-tight sm:block">{t.brand}</span>
//         </Link>
//         <div className="hidden items-center xl:flex">{links(t).map(([to, l]) => <NavLink key={to} to={to} end className={cls}>{l}</NavLink>)}</div>
//         <div className="flex items-center gap-2">
//           <LanguageSwitcher />
//           <button onClick={toggle} aria-label={t.theme} className="grid h-10 w-10 place-items-center rounded-full hover:bg-navy/10 dark:hover:bg-white/10">{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
//           <Link to="/contact" className="btn-primary hidden !py-2 text-base 2xl:inline-flex">{t.join}</Link>
//           <button className="xl:hidden" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
//         </div>
//       </nav>
//       {open && <div className="space-y-1 border-t border-navy/5 bg-cream p-4 dark:bg-[#0b1226] xl:hidden">
//         {links(t).map(([to, l]) => <Link key={to} to={to} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-lg font-semibold hover:bg-navy/5">{l}</Link>)}
//         <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary mt-2 w-full">{t.join}</Link>
//       </div>}
//     </header>
//   )
// }
