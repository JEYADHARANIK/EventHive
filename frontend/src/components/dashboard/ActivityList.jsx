function ActivityList({ activities }) {
  return (
    <div className="space-y-3">
      {activities.map((activity, index) => (
        <div
          key={activity}
          className="flex items-start gap-3 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300"
        >
          <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-cyan-300" />
          <span>{activity}</span>
          <span className="ml-auto text-xs text-slate-500">0{index + 1}</span>
        </div>
      ))}
    </div>
  )
}

export default ActivityList
