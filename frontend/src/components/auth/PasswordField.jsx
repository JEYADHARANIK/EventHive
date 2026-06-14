import { useMemo, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { getPasswordStrength, getPasswordValidationState } from '@/constants/passwordRules'

function PasswordField({
  label,
  id,
  placeholder,
  register,
  error,
  value = '',
  autoComplete,
  showStrength = false,
}) {
  const [visible, setVisible] = useState(false)
  const strength = useMemo(() => getPasswordStrength(value), [value])
  const validationState = useMemo(() => getPasswordValidationState(value), [value])

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-slate-200">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          placeholder={placeholder}
          autoComplete={autoComplete}
          {...register}
          className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 pr-12 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white/8 focus:ring-4 focus:ring-cyan-400/10"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>

      {error ? <p className="text-sm text-rose-300">{error}</p> : null}

      {showStrength ? (
        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-300">Password strength</p>
            <span
              className={`text-sm font-semibold ${
                strength.value === 'strong'
                  ? 'text-emerald-300'
                  : strength.value === 'medium'
                    ? 'text-amber-300'
                    : 'text-rose-300'
              }`}
            >
              {strength.label}
            </span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                strength.value === 'strong'
                  ? 'w-full bg-emerald-400'
                  : strength.value === 'medium'
                    ? 'w-2/3 bg-amber-400'
                    : 'w-1/3 bg-rose-400'
              }`}
            />
          </div>

          <div className="grid gap-2">
            {validationState.map((rule) => (
              <div key={rule.key} className="flex items-center gap-2 text-sm">
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs ${
                    rule.passed ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/5 text-slate-500'
                  }`}
                >
                  {rule.passed ? '✓' : '•'}
                </span>
                <span className={rule.passed ? 'text-slate-200' : 'text-slate-500'}>
                  {rule.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default PasswordField
