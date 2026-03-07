import { useCallback } from 'react'
import { motion } from 'framer-motion'

// Sticky, glassmorphism navbar with smooth scroll to page sections
function Navbar() {
  const handleScroll = useCallback((targetId) => {
    const el = document.getElementById(targetId)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const links = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="sticky top-0 z-30 border-b border-slate-800/70 bg-slate-950/80 backdrop-blur-2xl"
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <button
          type="button"
          onClick={() => handleScroll('hero')}
          className="text-sm font-semibold tracking-[0.25em] uppercase text-slate-100"
        >
          <span className="text-sky-400">Mohammed Qadeer</span>
        </button>
        <ul className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => handleScroll(link.id)}
                className="relative px-1 py-1 transition text-slate-300 hover:text-sky-300"
              >
                <span>{link.label}</span>
                <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-px scale-x-0 bg-gradient-to-r from-sky-400/0 via-sky-400 to-sky-400/0 transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => handleScroll('contact')}
          className="rounded-full bg-sky-500 px-4 py-1.5 text-xs font-semibold text-slate-950 shadow-[0_0_30px_rgba(56,189,248,0.8)] hover:bg-sky-400 transition"
        >
          Let&apos;s talk
        </button>
      </nav>
    </motion.header>
  )
}

export default Navbar // Included at the top of the Home page layout

