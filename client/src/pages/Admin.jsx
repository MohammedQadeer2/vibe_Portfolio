import { useState } from 'react'
import { createProject, createSkill } from '../api/client'

// Simple admin page where you can add projects and skills with your secret key
function Admin() {
  const [adminKey, setAdminKey] = useState('')
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    techStack: '',
    liveUrl: '',
    repoUrl: '',
    highlight: false,
    order: 1,
  })
  const [skillForm, setSkillForm] = useState({
    name: '',
    level: '',
    category: '',
    order: 1,
  })
  const [message, setMessage] = useState('')

  async function handleProjectSubmit(event) {
    event.preventDefault()
    setMessage('')
    try {
      const payload = {
        ...projectForm,
        techStack: projectForm.techStack
          ? projectForm.techStack.split(',').map((t) => t.trim())
          : [],
      }
      await createProject(payload, adminKey)
      setMessage('Project saved.')
      setProjectForm({
        title: '',
        description: '',
        techStack: '',
        liveUrl: '',
        repoUrl: '',
        highlight: false,
        order: 1,
      })
    } catch (error) {
      console.error(error)
      setMessage('Could not save project. Please check the key and data.')
    }
  }

  async function handleSkillSubmit(event) {
    event.preventDefault()
    setMessage('')
    try {
      const payload = {
        ...skillForm,
        order: Number(skillForm.order) || 1,
      }
      await createSkill(payload, adminKey)
      setMessage('Skill saved.')
      setSkillForm({
        name: '',
        level: '',
        category: '',
        order: 1,
      })
    } catch (error) {
      console.error(error)
      setMessage('Could not save skill. Please check the key and data.')
    }
  }

  return (
    <div className="min-h-screen bg-brand-pale text-black">
      <div className="mx-auto max-w-4xl px-4 py-10 space-y-8">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-black">Admin panel</h1>
          <p className="text-sm text-black/70">
            This page is only for you. Enter the same admin key that you put in the server <code className="rounded bg-brand-light/50 px-1 text-black">.env</code> file.
          </p>
          <input
            type="password"
            placeholder="Admin key"
            value={adminKey}
            onChange={(event) => setAdminKey(event.target.value)}
            className="mt-3 w-full max-w-sm rounded-lg border border-brand-light bg-white px-3 py-2 text-sm text-black shadow-sm focus:border-brand outline-none"
          />
        </header>

        <main className="grid gap-8 md:grid-cols-2">
          <section className="space-y-3 rounded-2xl border border-brand-light bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-dark">Add project</h2>
            <form onSubmit={handleProjectSubmit} className="space-y-3 text-xs">
              <input
                required
                placeholder="Title"
                value={projectForm.title}
                onChange={(event) =>
                  setProjectForm((prev) => ({ ...prev, title: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <textarea
                required
                placeholder="Short description"
                rows={3}
                value={projectForm.description}
                onChange={(event) =>
                  setProjectForm((prev) => ({ ...prev, description: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                placeholder="Tech stack (comma separated, e.g. React, Node, MongoDB)"
                value={projectForm.techStack}
                onChange={(event) =>
                  setProjectForm((prev) => ({ ...prev, techStack: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                placeholder="Live URL"
                value={projectForm.liveUrl}
                onChange={(event) =>
                  setProjectForm((prev) => ({ ...prev, liveUrl: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                placeholder="Repository URL"
                value={projectForm.repoUrl}
                onChange={(event) =>
                  setProjectForm((prev) => ({ ...prev, repoUrl: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <div className="flex items-center justify-between gap-2">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={projectForm.highlight}
                    onChange={(event) =>
                      setProjectForm((prev) => ({ ...prev, highlight: event.target.checked }))
                    }
                    className="h-3 w-3"
                  />
                  <span>Highlight project</span>
                </label>
                <input
                  type="number"
                  min={0}
                  placeholder="Order"
                  value={projectForm.order}
                  onChange={(event) =>
                    setProjectForm((prev) => ({ ...prev, order: Number(event.target.value) }))
                  }
                  className="w-20 rounded-lg border border-brand-light bg-brand-pale px-2 py-1 text-black shadow-sm focus:border-brand outline-none"
                />
              </div>
              <button
                type="submit"
                className="mt-1 inline-flex items-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"
              >
                Save project
              </button>
            </form>
          </section>

          <section className="space-y-3 rounded-2xl border border-brand-light bg-white p-4 shadow-sm">
            <h2 className="text-sm font-semibold text-brand-dark">Add skill</h2>
            <form onSubmit={handleSkillSubmit} className="space-y-3 text-xs">
              <input
                required
                placeholder="Name (e.g. React)"
                value={skillForm.name}
                onChange={(event) =>
                  setSkillForm((prev) => ({ ...prev, name: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                placeholder="Level (e.g. Advanced, Intermediate)"
                value={skillForm.level}
                onChange={(event) =>
                  setSkillForm((prev) => ({ ...prev, level: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                placeholder="Category (e.g. Frontend, Backend, Tools)"
                value={skillForm.category}
                onChange={(event) =>
                  setSkillForm((prev) => ({ ...prev, category: event.target.value }))
                }
                className="w-full rounded-lg border border-brand-light bg-brand-pale px-2 py-2 text-black shadow-sm focus:border-brand outline-none"
              />
              <input
                type="number"
                min={0}
                placeholder="Order"
                value={skillForm.order}
                onChange={(event) =>
                  setSkillForm((prev) => ({ ...prev, order: event.target.value }))
                }
                className="w-24 rounded-lg border border-brand-light bg-brand-pale px-2 py-1 text-black shadow-sm focus:border-brand outline-none"
              />
              <button
                type="submit"
                className="mt-1 inline-flex items-center rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark"
              >
                Save skill
              </button>
            </form>
          </section>
        </main>

        {message && <p className="text-xs text-brand-dark">{message}</p>}
      </div>
    </div>
  )
}

export default Admin // Linked from the router so you can open /admin and manage data

