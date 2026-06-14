function Navbar() {
  return (
    <header className="border-b border-white/10 bg-slate-950/60 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 lg:px-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-blue-300/80">
            EventHive
          </p>
          <h1 className="text-lg font-semibold text-white">Event Management Platform</h1>
        </div>
        <div className="rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-100">
          Foundation Ready
        </div>
      </div>
    </header>
  )
}

export default Navbar
