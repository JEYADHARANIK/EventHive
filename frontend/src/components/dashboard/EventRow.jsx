function EventRow({ event }) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/50 p-4 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-white">{event.name}</p>
        <p className="mt-1 text-sm text-slate-400">
          {event.date} · {event.time} · {event.venue}
        </p>
      </div>
      {'status' in event ? (
        <span className="w-fit rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
          {event.status}
        </span>
      ) : null}
    </div>
  )
}

export default EventRow
