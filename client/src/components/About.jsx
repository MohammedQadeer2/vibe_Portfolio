import SectionShell from './SectionShell'

// Concise overview of who you are, your approach and how you work
function About() {
  return (
    <SectionShell id="about" eyebrow="About" title="A developer who Build with intent.">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-4 text-sm text-black/80">
          <p>
            <b>I build scalable MERN applications with a strong focus on backend architecture, REST API design, and clean system structure.</b>
          </p>
          <p>
            From backend APIs to pixel‑level polish on the frontend, I enjoy owning the full stack and collaborating
            with designers and engineers to ship high‑quality, maintainable products.
          </p>
        </div>
        <div className="space-y-4 text-xs text-black/70">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-dark">Core strengths</h3>
            <ul className="mt-3 space-y-1">
              <li><b>Clean, maintainable MERN codebases</b></li>
              <li><b>API design & data modeling</b></li>
            </ul>
          </div>
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-dark">How I work</h3>
            <p className="mt-3"><b>
              I prefer clear communication, small iterations and a strong focus on fundamentals: readable code, obvious
              layouts and smooth, understated motion.
              </b>
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}

export default About // Included inside Home to tell your story alongside skills and projects

