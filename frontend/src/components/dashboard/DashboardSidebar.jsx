import { LayoutDashboard, CalendarDays, UserRound, Settings, LogOut } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'My Events', icon: CalendarDays },
  { label: 'Profile', icon: UserRound },
  { label: 'Settings', icon: Settings },
  { label: 'Logout', icon: LogOut },
]

function DashboardSidebar() {
  return (
    <aside className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_24px_80px_rgba(2,8,23,0.22)] backdrop-blur-xl">
      <div className="mb-6 rounded-3xl border border-cyan-400/20 bg-cyan-400/10 p-5">
        <p className="text-sm text-cyan-200">Student Dashboard</p>
        <p className="mt-2 font-heading text-2xl font-semibold text-white">EventHive</p>
      </div>

      <nav className="space-y-2">
        {items.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                item.active
                  ? 'bg-cyan-400 text-slate-950'
                  : 'border border-transparent text-slate-300 hover:border-cyan-400/30 hover:bg-cyan-400/10 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}

export default DashboardSidebar
