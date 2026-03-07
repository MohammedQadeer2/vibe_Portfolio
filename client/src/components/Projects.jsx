import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import SectionShell from './SectionShell'
import { fetchProjects } from '../api/client'

// Loads projects from the API and shows them as simple cards
function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    async function load() {
      try {
        const data = await fetchProjects()
        if (isMounted) setProjects(data)
      } catch (err) {
        console.error(err)
        if (isMounted) setError('Unable to load projects right now.')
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
    <SectionShell id="projects" eyebrow="Projects" title="Selected work, built with care.">
      {loading && <p className="text-sm text-slate-300">Loading projects…</p>}
      {error && <p className="text-sm text-rose-300">{error}</p>}

      {!loading && !error && (
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project._id || project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, ease: 'easeOut', delay: index * 0.03 }}
              className="group rounded-2xl border border-slate-800 bg-slate-950/70 p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-50">{project.title}</h3>
                  {project.highlight && (
                    <span className="rounded-full bg-sky-500/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-300">
                      Highlight
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm text-slate-200/90">{project.description}</p>
                {project.techStack?.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-2 text-[11px] text-slate-100">
                    {project.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-slate-900 px-3 py-1 ring-1 ring-slate-700"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-5 flex flex-wrap gap-3 text-[11px] font-medium">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full bg-sky-500 px-4 py-1.5 text-slate-950 hover:bg-sky-400 transition"
                    >
                      Live preview
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center rounded-full border border-slate-700 bg-slate-950 px-4 py-1.5 text-slate-200 hover:border-sky-400 hover:text-sky-200 transition"
                    >
                      View code
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </SectionShell>
  )
}

export default Projects // Pulls data from /api/projects, keeping the UI in sync with MongoDB

