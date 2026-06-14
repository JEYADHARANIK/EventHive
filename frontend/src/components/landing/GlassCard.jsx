function GlassCard({ className = '', children }) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/5 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  )
}

export default GlassCard
