import { motion } from 'framer-motion'
import StatCard from '@/components/dashboard/StatCard'
import SectionCard from '@/components/dashboard/SectionCard'
import DashboardSidebar from '@/components/dashboard/DashboardSidebar'
import EventRow from '@/components/dashboard/EventRow'
import ActivityList from '@/components/dashboard/ActivityList'
import { dashboardStats, registeredEvents, upcomingEvents, recentActivity } from '@/data/dashboard'

function DashboardPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),linear-gradient(180deg,#0b1220_0%,#09111d_100%)] px-4 py-10 text-slate-100 lg:px-6">
      <div className="mx-auto grid w-full max-w-7xl gap-6 lg:grid-cols-[280px_1fr]">
        <DashboardSidebar />

        <div className="space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">
                Dashboard
              </p>
              <h1 className="mt-3 font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Welcome back, Student
              </h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-slate-300 md:text-lg">
                Track your upcoming events, registrations, completed sessions, and
                recent activity from one clean workspace.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {dashboardStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
          </motion.section>

          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <SectionCard title="My Registered Events">
              <div className="space-y-3">
                {registeredEvents.map((event) => (
                  <EventRow key={event.id} event={event} />
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Recent Activity">
              <ActivityList activities={recentActivity} />
            </SectionCard>
          </div>

          <SectionCard
            title="Upcoming Events"
            action={
              <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-300">
                Next 2 events
              </span>
            }
          >
            <div className="grid gap-3 md:grid-cols-2">
              {upcomingEvents.map((event) => (
                <EventRow key={event.id} event={event} />
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
