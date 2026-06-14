import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarDays, Clock3, MapPin, UserRound, Users, BookmarkPlus, Ticket } from 'lucide-react'
import { dummyEvents } from '@/data/events'

function EventDetailsPage() {
  const { id } = useParams()
  const event = dummyEvents.find((item) => item.id === id)

  if (!event) {
    return <Navigate to="/events" replace />
  }

  const relatedEvents = dummyEvents.filter(
    (item) => item.id !== event.id && item.category === event.category,
  )

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),linear-gradient(180deg,#0b1220_0%,#09111d_100%)] px-4 py-10 text-slate-100 lg:px-6">
      <div className="mx-auto w-full max-w-7xl space-y-8">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl"
        >
          <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
            <div
              className="min-h-[300px] bg-cover bg-center"
              style={{ background: event.banner }}
            >
              <div className="flex h-full min-h-[300px] items-end bg-[linear-gradient(180deg,transparent_0%,rgba(2,6,23,0.85)_100%)] p-6 md:p-8">
                <div className="max-w-2xl">
                  <div className="mb-4 inline-flex rounded-full border border-white/20 bg-slate-950/40 px-4 py-2 text-sm text-cyan-200 backdrop-blur">
                    {event.category}
                  </div>
                  <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
                    {event.name}
                  </h1>
                  <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200 md:text-lg">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-5 p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <InfoTile icon={CalendarDays} label="Date" value={event.date} />
                <InfoTile icon={Clock3} label="Time" value={event.time} />
                <InfoTile icon={MapPin} label="Venue" value={event.venue} />
                <InfoTile icon={UserRound} label="Organizer" value={event.organizer} />
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">
                  Speaker
                </p>
                <p className="mt-3 text-xl font-semibold text-white">{event.speaker}</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">
                      Available Seats
                    </p>
                    <p className="mt-2 font-heading text-3xl font-semibold text-white">
                      {event.seats}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cyan-400/10 p-4 text-cyan-300">
                    <Users className="h-6 w-6" />
                  </div>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  <Ticket className="h-4 w-4" />
                  Register Now
                </button>
                <button
                  type="button"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 font-semibold text-white transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  <BookmarkPlus className="h-4 w-4 text-cyan-300" />
                  Save Event
                </button>
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl md:p-8"
          >
            <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">Agenda</p>
            <div className="mt-6 space-y-4">
              {event.agenda.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl md:p-8"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-cyan-300/80">
                  Related Events
                </p>
                <h2 className="mt-2 font-heading text-2xl font-semibold text-white">
                  More events in {event.category}
                </h2>
              </div>
              <Link
                to="/events"
                className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
              >
                Back to events
              </Link>
            </div>

            <div className="mt-6 grid gap-4">
              {relatedEvents.length > 0 ? (
                relatedEvents.slice(0, 3).map((relatedEvent) => (
                  <Link
                    key={relatedEvent.id}
                    to={`/events/${relatedEvent.id}`}
                    className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
                  >
                    <p className="font-semibold text-white">{relatedEvent.name}</p>
                    <p className="mt-2 text-sm text-slate-400">
                      {relatedEvent.date} · {relatedEvent.venue}
                    </p>
                  </Link>
                ))
              ) : (
                <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4 text-slate-300">
                  No related events found.
                </div>
              )}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  )
}

function InfoTile({ icon: Icon, label, value }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-4">
      <div className="flex items-center gap-3 text-slate-400">
        <Icon className="h-4 w-4 text-cyan-300" />
        <span className="text-sm">{label}</span>
      </div>
      <p className="mt-3 text-base font-semibold text-white">{value}</p>
    </div>
  )
}

export default EventDetailsPage
