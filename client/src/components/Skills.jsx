import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionShell from './SectionShell'
import { fetchSkills } from '../api/client'

// Fetches and renders skills from the backend as a structured, animated grid
function Skills() {
  const [skillsByCategory, setSkillsByCategory] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function load() {
      try {
        const skills = await fetchSkills()
        if (!isMounted) return

        const grouped = skills.reduce((acc, skill) => {
          const key = skill.category || 'Other'
          if (!acc[key]) acc[key] = []
          acc[key].push(skill)
          return acc
        }, {})

        setSkillsByCategory(grouped)
      } catch (err) {
        console.error(err)
        if (isMounted) setError('Unable to load skills right now.')
      } finally {
        if (isMounted) setLoading(false)
      }
    }

    load()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <SectionShell id="skills" eyebrow="Skills" title="Technologies I work with.">
      {loading && <p className="text-sm text-slate-300">Loading skills…</p>}
      {error && <p className="text-sm text-rose-300">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-6 md:grid-cols-3">
          {Object.entries(skillsByCategory).map(([category, items]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4"
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-200">
                {items.map((skill) => (
                  <li
                    key={skill._id}
                    className="rounded-full bg-slate-900/70 px-3 py-1 shadow-[0_10px_30px_rgba(15,23,42,0.7)]"
                  >
                    <span>{skill.name}</span>
                    {skill.level && <span className="ml-2 text-slate-400">· {skill.level}</span>}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      )}
    </SectionShell>
  )
}

export default Skills // Connected to backend /api/skills via the shared Axios client

