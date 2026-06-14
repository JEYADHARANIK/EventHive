const navItems = [
  'Dashboard',
  'Events',
  'Bookings',
  'Tickets',
  'Analytics',
  'Profile',
]

function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 rounded-3xl border border-white/10 bg-white/5 p-4 shadow-soft backdrop-blur lg:block">
      <div className="mb-4 rounded-2xl bg-white/5 p-4">
        <p className="text-sm text-slate-300">Roles</p>
        <p className="mt-1 text-lg font-semibold text-white">
          Student · Organizer · Admin
        </p>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <div
            key={item}
            className="rounded-2xl border border-transparent px-4 py-3 text-sm text-slate-300 transition hover:border-blue-400/30 hover:bg-blue-400/10 hover:text-white"
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
