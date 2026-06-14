import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'
import { userTypes } from '@/data/landingContent'

function UserTypesSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
      <SectionHeading
        eyebrow="User Types"
        title="Tailored experiences for every role"
        description="Each user sees a focused experience that matches their responsibilities and goals."
      />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {userTypes.map((userType, index) => {
          const Icon = userType.icon
          return (
            <motion.div
              key={userType.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <GlassCard className="h-full p-6">
                <div className="mb-5 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-white">
                      {userType.title}
                    </h3>
                    <p className="text-sm text-slate-400">Role-specific dashboard</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {userType.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-slate-300">
                      <span className="h-2.5 w-2.5 rounded-full bg-cyan-300" />
                      {point}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default UserTypesSection
