import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarPlus, ArrowUpDown } from 'lucide-react'
import SearchBar from '@/components/events/SearchBar'
import CategoryFilter from '@/components/events/CategoryFilter'
import EventCard from '@/components/events/EventCard'
import { dummyEvents, eventCategories, sortOptions } from '@/data/events'

function EventsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('latest')

  const filteredEvents = useMemo(() => {
    const query = search.trim().toLowerCase()
    const matchesSearch = (event) =>
      !query ||
      [event.name, event.category, event.venue, event.organizer].some((field) =>
        field.toLowerCase().includes(query),
      )

    const matchesCategory = (event) => category === 'All' || event.category === category

    const sorted = [...dummyEvents]
      .filter((event) => matchesSearch(event) && matchesCategory(event))
      .sort((firstEvent, secondEvent) => {
        if (sortBy === 'popular') return secondEvent.popularity - firstEvent.popularity
        if (sortBy === 'upcoming')
          return new Date(firstEvent.date) - new Date(secondEvent.date)
        return new Date(secondEvent.createdAt) - new Date(firstEvent.createdAt)
      })

    return sorted
  }, [category, search, sortBy])

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),linear-gradient(180deg,#0b1220_0%,#09111d_100%)] px-4 py-10 text-slate-100 lg:px-6">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl md:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300/80">
                Events
              </p>
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Discover and explore upcoming events
              </h1>
              <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">
                Browse workshops, hackathons, career events, and more across the
                EventHive ecosystem.
              </p>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <CalendarPlus className="h-4 w-4" />
              Create Event
            </button>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto]">
            <SearchBar value={search} onChange={setSearch} />
            <label className="flex min-w-[220px] items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300">
              <ArrowUpDown className="h-4 w-4 text-cyan-300" />
              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="w-full bg-transparent text-sm outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value} className="bg-slate-950">
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-6">
            <CategoryFilter
              categories={eventCategories}
              selectedCategory={category}
              onSelectCategory={setCategory}
            />
          </div>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <EventCard event={event} />
            </motion.div>
          ))}
        </div>

        {filteredEvents.length === 0 ? (
          <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center text-slate-300">
            No events match your search or filters.
          </div>
        ) : null}
      </div>
    </div>
  )
}

export default EventsPage
