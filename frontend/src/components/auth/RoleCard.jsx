import { motion } from 'framer-motion'

function RoleCard({ role, selected, onSelect }) {
  const Card = motion.button

  return (
    <Card
      type="button"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(role.value)}
      className={`w-full rounded-3xl border p-5 text-left transition ${
        selected
          ? 'border-cyan-400/60 bg-cyan-400/10 shadow-lg shadow-cyan-400/10'
          : 'border-white/10 bg-white/5 hover:border-cyan-400/30 hover:bg-white/8'
      }`}
      aria-pressed={selected}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 className="font-heading text-xl font-semibold text-white">{role.label}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">{role.description}</p>
        </div>
        <div
          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
            selected ? 'border-cyan-300 bg-cyan-400' : 'border-white/20 bg-transparent'
          }`}
        >
          {selected ? <span className="h-2 w-2 rounded-full bg-slate-950" /> : null}
        </div>
      </div>
    </Card>
  )
}

export default RoleCard
