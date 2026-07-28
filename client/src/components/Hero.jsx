import { useState } from 'react'
import { motion } from 'framer-motion'

function Hero() {
  const [photoSrc, setPhotoSrc] = useState('/profile.jpeg')

  return (
    <section id="hero" className="bg-brand-pale">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 pt-24 pb-16 sm:px-6 lg:px-8 md:flex-row md:items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex-1"
        >
          <p className="inline-flex items-center rounded-full border border-brand-light bg-white px-3 py-1 text-[11px] font-medium text-black/70 shadow-sm">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-brand" />
            Open to internships and remote roles
          </p>
          <h1 className="mt-5 text-2xl sm:text-5xl lg:text-4xl font-semibold tracking-tight text-black">
            Full Stack Developer (Backend-Oriented)
            <span className="block text-base font-normal text-black/70 mt-3">
              Building scalable APIs & production-ready systems.
            </span>
          </h1>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-brand px-6 py-2 text-xs font-semibold text-white hover:bg-brand-dark transition shadow-sm"
            >
              See my work
            </a>
            <a
              href="/Resume.pdf"
              className="inline-flex items-center rounded-full border-2 border-black bg-white px-5 py-2 text-xs font-medium text-black hover:bg-black hover:text-white transition shadow-sm"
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
            <div className="h-40 w-40 sm:h-48 sm:w-48 rounded-full border-4 border-brand-light bg-white shadow-md flex items-center justify-center overflow-hidden">
              <img
                src={photoSrc}
                alt="Your profile"
                className="h-full w-full object-cover"
                onError={() => setPhotoSrc('/profile.svg')}
              />
            </div>
            <p className="text-xs text-black/60 text-center">
              I build backend systems that are secure, scalable, and production-ready.
              Currently exploring system design & performance optimization.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
