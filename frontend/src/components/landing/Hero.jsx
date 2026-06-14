import { ArrowRight, CalendarPlus } from 'lucide-react'
import { motion } from 'framer-motion'
import GlassCard from './GlassCard'
import ActionButton from './ActionButton'

function Hero() {
  return (
    <section id="home" className="mx-auto w-full max-w-7xl px-4 py-16 lg:px-6 lg:py-20">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            Event management made modern
          </div>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Discover, Create &amp; Manage Events Effortlessly
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
            EventHive helps students, organizers, and communities manage events,
            registrations, tickets, and attendance in one place.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <ActionButton href="#features">
              Explore Events <ArrowRight className="ml-2 h-4 w-4" />
            </ActionButton>
            <ActionButton href="#cta" variant="secondary">
              <CalendarPlus className="mr-2 h-4 w-4" /> Create Event
            </ActionButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <GlassCard className="p-4 md:p-6">
            <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 md:p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">Event Manager Dashboard</p>
                  <h3 className="font-heading text-xl font-semibold text-white">
                    Dashboard Mockup
                  </h3>
                </div>
                <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">
                  Live
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-[1.25fr_0.75fr]">
                <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Upcoming Event</p>
                      <p className="mt-1 font-semibold text-white">TechFest 2026</p>
                    </div>
                    <div className="rounded-xl bg-cyan-400/10 px-3 py-2 text-sm text-cyan-200">
                      24 Jun
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      ['Registrations', '1,284'],
                      ['Tickets', '920'],
                      ['Attendance', '87%'],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-2xl bg-slate-900/70 p-3">
                        <p className="text-xs text-slate-400">{label}</p>
                        <p className="mt-2 font-heading text-lg font-semibold text-white">
                          {value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                  {[
                    ['Student', 'Registered'],
                    ['Organizer', 'Published'],
                    ['Admin', 'Verified'],
                  ].map(([role, state]) => (
                    <div key={role} className="rounded-2xl bg-slate-900/70 p-3">
                      <p className="text-xs text-slate-400">{role}</p>
                      <p className="mt-1 text-base font-medium text-white">{state}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
