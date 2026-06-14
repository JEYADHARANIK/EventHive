import { motion } from 'framer-motion'
import { ShieldCheck, Sparkles } from 'lucide-react'

function AuthLayout({
  title,
  description,
  children,
  variant = 'centered',
  sideContent,
  badge = 'Secure authentication flow',
}) {
  if (variant === 'split') {
    return (
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),linear-gradient(180deg,#0b1220_0%,#09111d_100%)] px-4 py-8 text-slate-100 lg:px-6">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="order-2 lg:order-1"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
              <ShieldCheck className="h-4 w-4" />
              {badge}
            </div>

            <div className="max-w-2xl">
              <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-6xl">
                EventHive
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300 md:text-xl">
                Manage events, registrations, tickets, and attendees from one unified
                platform.
              </p>
            </div>

            {sideContent}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="order-1 mx-auto w-full max-w-xl lg:order-2 lg:justify-self-end"
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(2,8,23,0.35)] backdrop-blur-xl md:p-8">
              <div className="mb-8 text-center">
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">
                  Sign In
                </p>
                <h2 className="mt-3 font-heading text-3xl font-semibold text-white md:text-4xl">
                  {title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                  {description}
                </p>
              </div>
              {children}
            </div>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.14),transparent_30%),linear-gradient(180deg,#0b1220_0%,#09111d_100%)] px-4 py-10 text-slate-100">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <div className="mb-6 flex items-center justify-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <ShieldCheck className="h-4 w-4" />
            {badge}
          </div>

          <div className="mb-8 text-center">
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-white md:text-5xl">
              EventHive
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Manage events, tickets, and attendance with a polished experience for
              students and organizers.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {[
                'Role-based access controls',
                'Secure password validation',
                'Clean, scalable architecture',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur"
                >
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span className="text-sm text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_rgba(2,8,23,0.35)] backdrop-blur-xl md:p-8">
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">
                Create Account
              </p>
              <h2 className="mt-3 font-heading text-3xl font-semibold text-white md:text-4xl">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-300 md:text-base">
                {description}
              </p>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default AuthLayout
