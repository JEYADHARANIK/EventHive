import { motion } from 'framer-motion'

function Button({
  children,
  type = 'button',
  variant = 'primary',
  loading = false,
  className = '',
  onClick,
  disabled = false,
}) {
  const base =
    'inline-flex w-full items-center justify-center rounded-2xl px-5 py-3.5 font-semibold transition focus:outline-none focus:ring-4 focus:ring-cyan-400/15 disabled:cursor-not-allowed disabled:opacity-70'
  const styles =
    variant === 'secondary'
      ? 'border border-white/10 bg-white/5 text-white hover:border-cyan-400/30 hover:bg-cyan-400/10'
      : 'bg-cyan-400 text-slate-950 hover:bg-cyan-300'

  return (
    <motion.button
      type={type}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${base} ${styles} ${className}`}
    >
      {loading ? 'Please wait...' : children}
    </motion.button>
  )
}

export default Button
