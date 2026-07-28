function Footer() {
  return (
    <footer className="border-t border-black/10 bg-brand-dark">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6 text-[11px] text-brand-light sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Vibe Portfolio. Built with MERN.</p>
        <p className="hidden sm:block text-white/80">
          Designed for calm, focused experiences — no clutter, just signal.
        </p>
      </div>
    </footer>
  )
}

export default Footer
