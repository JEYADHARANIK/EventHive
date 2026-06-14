import { ArrowRight, LogIn } from 'lucide-react'
import GlassCard from './GlassCard'
import ActionButton from './ActionButton'

function CTASection() {
  return (
    <section id="cta" className="mx-auto w-full max-w-7xl px-4 py-10 lg:px-6">
      <GlassCard className="overflow-hidden p-8 md:p-10">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-300/80">
              Get Started
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to Host or Join Amazing Events?
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <ActionButton href="/signup">
              Sign Up <ArrowRight className="ml-2 h-4 w-4" />
            </ActionButton>
            <ActionButton href="/login" variant="secondary">
              <LogIn className="mr-2 h-4 w-4" /> Login
            </ActionButton>
          </div>
        </div>
      </GlassCard>
    </section>
  )
}

export default CTASection
