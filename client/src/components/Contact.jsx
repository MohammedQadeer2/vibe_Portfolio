import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionShell from './SectionShell'
import { submitContact } from '../api/client'

// Contact form that posts messages to the backend and gives subtle feedback
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: null, message: '' })
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setStatus({ type: null, message: '' })
    setSubmitting(true)

    try {
      await submitContact({ ...form, origin: 'portfolio-contact' })
      setStatus({ type: 'success', message: 'Message sent. I’ll get back to you shortly.' })
      setForm({ name: '', email: '', message: '' })
    } catch (error) {
      console.error(error)
      setStatus({ type: 'error', message: 'Something went wrong. Please try again in a moment.' })
    } finally {
      setSubmitting(false)
    }
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <SectionShell id="contact" eyebrow="Contact" title="Let’s talk about your next project.">
      <div className="grid gap-8 md:grid-cols-5">
        <div className="space-y-4 text-sm text-black/80 md:col-span-2">
          <p>
            Whether you&apos;re looking for an intern to help ship features or a collaborator for a new idea, I&apos;d
            love to hear from you. Share a bit about what you&apos;re building and I&apos;ll reply with thoughtful next
            steps.
          </p>
          <p className="text-xs text-black/50">
            I usually respond within 24–48 hours. Feel free to include links to designs, documents or repositories.
          </p>
        </div>
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="md:col-span-3 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs text-black/70">
              Name
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-brand-light bg-brand-pale px-3 py-2 text-sm text-black outline-none ring-0 focus:border-brand"
              />
            </label>
            <label className="text-xs text-black/70">
              Email
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-brand-light bg-brand-pale px-3 py-2 text-sm text-black outline-none ring-0 focus:border-brand"
              />
            </label>
          </div>
          <label className="text-xs text-black/70">
            Message
            <textarea
              required
              name="message"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-brand-light bg-brand-pale px-3 py-2 text-sm text-black outline-none ring-0 focus:border-brand"
            />
          </label>
          <div className="flex items-center justify-between gap-4">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center rounded-full bg-brand px-6 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-dark disabled:opacity-60"
            >
              {submitting ? 'Sending…' : 'Send message'}
            </button>
            {status.message && (
              <p
                className={`text-xs ${
                  status.type === 'success' ? 'text-brand-dark' : 'text-red-600'
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </SectionShell>
  )
}

export default Contact // Talks to /api/contact and surfaces validation / network feedback to the user

