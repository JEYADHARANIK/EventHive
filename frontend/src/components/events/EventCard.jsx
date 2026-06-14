import { motion } from 'framer-motion'
import { CalendarDays, Clock3, MapPin, Users, BadgeIndianRupee } from 'lucide-react'
import { Link } from 'react-router-dom'

function EventCard({ event }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl"
    >
      <div
        className="relative h-48 overflow-hidden"
        style={{ background: event.banner }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_30%)]" />
        <div className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-slate-950/35 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {event.category}
        </div>
      </div>

      <div className="space-y-5 p-6">
        <div className="space-y-2">
          <h3 className="font-heading text-2xl font-semibold text-white">{event.name}</h3>
          <p className="text-sm text-slate-400">Organizer: {event.organizer}</p>
        </div>

        <div className="grid gap-3 text-sm text-slate-300">
          <div className="flex items-center gap-3">
            <CalendarDays className="h-4 w-4 text-cyan-300" />
            <span>{event.date}</span>
            <span className="text-slate-500">•</span>
            <Clock3 className="h-4 w-4 text-cyan-300" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-cyan-300" />
            <span>{event.venue}</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="h-4 w-4 text-cyan-300" />
            <span>{event.seats} seats available</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <BadgeIndianRupee className="h-4 w-4 text-cyan-300" />
            Popularity Score
          </div>
          <span className="font-heading text-lg font-semibold text-white">
            {event.popularity}
          </span>
        </div>

        <Link
          to={`/events/${event.id}`}
          className="inline-flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          View Details
        </Link>
      </div>
    </motion.article>
  )
}

export default EventCard
