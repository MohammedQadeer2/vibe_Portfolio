import { motion } from 'framer-motion'

// Simple wrapper that gives each section the same padding and soft animation
function SectionShell({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14"
      >
        <header className="mb-8">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-slate-400">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-slate-50">
              {title}
            </h2>
          )}
        </header>
        <div className="rounded-3xl border border-slate-800 bg-slate-900/70">
          <div className="p-6 sm:p-8 lg:p-9">{children}</div>
        </div>
      </motion.div>
    </section>
  )
}

export default SectionShell // Reused by sections like About, Skills, Projects and Contact

