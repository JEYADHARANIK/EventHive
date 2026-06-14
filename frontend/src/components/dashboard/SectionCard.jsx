function SectionCard({ title, children, action }) {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_24px_80px_rgba(2,8,23,0.22)] backdrop-blur-xl md:p-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="font-heading text-2xl font-semibold text-white">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export default SectionCard
