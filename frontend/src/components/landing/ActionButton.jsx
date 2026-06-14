import { Link } from 'react-router-dom'

function ActionButton({ children, variant = 'primary', href = '#home' }) {
  const base =
    'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300'
  const styles =
    variant === 'primary'
      ? 'bg-cyan-400 text-slate-950 shadow-lg shadow-cyan-400/20 hover:-translate-y-0.5 hover:bg-cyan-300'
      : 'border border-white/10 bg-white/5 text-white hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-cyan-400/10'

  if (href.startsWith('#')) {
    return (
      <a className={`${base} ${styles}`} href={href}>
        {children}
      </a>
    )
  }

  return (
    <Link className={`${base} ${styles}`} to={href}>
      {children}
    </Link>
  )
}

export default ActionButton
