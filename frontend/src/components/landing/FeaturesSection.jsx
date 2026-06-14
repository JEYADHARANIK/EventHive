import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'
import { featureCards } from '@/data/landingContent'

function FeaturesSection() {
  return (
    <section id="features" className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
      <SectionHeading
        eyebrow="Features"
        title="Everything you need in one platform"
        description="Purpose-built tools for event discovery, registration, booking, ticketing, verification, and insights."
      />

      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {featureCards.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <GlassCard className="h-full p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:bg-white/8">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-300">{feature.description}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}

export default FeaturesSection
