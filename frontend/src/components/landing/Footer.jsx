import { navLinks } from '@/data/landingContent'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/60">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row md:items-center md:justify-between lg:px-6">
        <div>
          <p className="font-heading text-lg font-semibold text-white">EventHive</p>
          <p className="mt-2 text-sm text-slate-400">
            Event management and ticket booking for students, organizers, and admins.
          </p>
        </div>

        <div className="flex flex-wrap gap-5 text-sm text-slate-300">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="transition hover:text-white">
              {link.label}
            </a>
          ))}
          <a href="#cta" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
