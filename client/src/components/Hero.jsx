import { useState } from 'react'
import { motion } from 'framer-motion'

// Intro section with a simple headline and profile image
function Hero() {
  const [photoSrc, setPhotoSrc] = useState('../public/profile.jpeg')

  return (
    <section id="hero" className="bg-slate-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 pt-24 pb-16 sm:px-6 lg:px-8 md:flex-row md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex-1"
        >
          <p className="inline-flex items-center rounded-full border border-slate-800 bg-slate-900/70 px-3 py-1 text-[11px] font-medium text-slate-300">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-sky-400" />
            Open to internships and remote roles
          </p>
          <h1 className="mt-5 text-2xl sm:text-5xl lg:text-4xl font-semibold tracking-tight text-slate-50">
            Full Stack Developer (Backend-Oriented)
            <span className="block text-base font-normal text-slate-300 mt-3">
              Building scalable APIs & production-ready systems.
            </span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-sky-500 px-6 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              See my work
            </a>
            <a
              href="/Resume.pdf"
              className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-5 py-2 text-xs font-medium text-slate-200 hover:border-sky-400 hover:text-sky-200 transition"
            >
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="flex-1"
        >
          <div className="mx-auto flex flex-col items-center gap-4">
            <div className="h-40 w-40 sm:h-48 sm:w-48 rounded-full border border-slate-700 bg-slate-900/80 flex items-center justify-center overflow-hidden">
              <img
                src={photoSrc}
                alt="Your profile"
                className="h-full w-full object-cover"
                onError={() => setPhotoSrc('/profile.svg')}
              />
            </div>
            <p className="text-xs text-slate-400 text-center">
              I build backend systems that are secure, scalable, and production-ready.
              Currently exploring system design & performance optimization.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Fix: use "/profile.jpg" and "/Resume.pdf" (no "public/...") because Vite serves public files from the site root
export default Hero // Used by Home.jsx as the top section users see first

