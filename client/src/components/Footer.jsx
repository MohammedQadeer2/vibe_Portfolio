// Minimal footer to close the one‑page layout with a subtle touch
function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6 text-[11px] text-slate-500 sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Vibe Portfolio. Built with MERN.</p>
        <p className="hidden sm:block">
          Designed for calm, focused experiences — no clutter, just signal.
        </p>
      </div>
    </footer>
  )
}

export default Footer // Rendered at the bottom of Home to complete the page structure

