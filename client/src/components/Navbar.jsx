import { useCallback } from 'react'
import { motion } from 'framer-motion'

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
      className="sticky top-0 z-30 border-b border-black/10 bg-brand-dark backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
        <button
          type="button"
          onClick={() => handleScroll('hero')}
          className="text-sm font-semibold tracking-[0.25em] uppercase text-white"
        >
          Mohammed Qadeer
        </button>
        <ul className="hidden md:flex items-center gap-6 text-xs font-medium text-brand-light">
          {links.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => handleScroll(link.id)}
                className="relative px-1 py-1 transition text-brand-light hover:text-white"
              >
                <span>{link.label}</span>
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => handleScroll('contact')}
          className="rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-brand-light hover:text-brand-dark transition"
        >
          Let&apos;s talk
        </button>
      </nav>
    </motion.header>
  )
}

export default Navbar
