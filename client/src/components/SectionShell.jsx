import { motion } from 'framer-motion'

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
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-brand">
              {eyebrow}
            </p>
          )}
          {title && (
            <h2 className="mt-2 text-2xl sm:text-3xl font-semibold text-black">
              {title}
            </h2>
          )}
        </header>
        <div className="rounded-3xl border border-brand-light bg-white shadow-sm">
          <div className="p-6 sm:p-8 lg:p-9">{children}</div>
        </div>
      </motion.div>
    </section>
  )
}

export default SectionShell
