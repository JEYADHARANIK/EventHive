import SectionHeading from './SectionHeading'
import GlassCard from './GlassCard'

function AboutSection() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-6">
      <GlassCard className="p-8 md:p-10">
        <SectionHeading
          eyebrow="About EventHive"
          title="Built for modern event experiences"
          description="EventHive is a modern event management platform where organizers can create and manage events while participants can discover, register, and attend events seamlessly."
        />
      </GlassCard>
    </section>
  )
}

export default AboutSection
