import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Chrome, CheckCircle2 } from 'lucide-react'
import AuthLayout from '@/components/auth/AuthLayout'
import InputField from '@/components/auth/InputField'
import PasswordField from '@/components/auth/PasswordField'
import RoleCard from '@/components/auth/RoleCard'
import { PUBLIC_ROLES, ROLES } from '@/constants/roles'
import { PASSWORD_RULES, getPasswordStrength } from '@/constants/passwordRules'
import { registrationValidation } from '@/constants/registrationValidation'

function Register() {
  const [selectedRole, setSelectedRole] = useState(ROLES.STUDENT)
  const [showTermsError, setShowTermsError] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      role: ROLES.STUDENT,
      terms: false,
    },
  })

  const password = watch('password', '')
  const strength = useMemo(() => getPasswordStrength(password), [password])

  const onSubmit = async (formData) => {
    if (!formData.terms) {
      setShowTermsError(true)
      return
    }

    setShowTermsError(false)
    console.log({
      ...formData,
      role: selectedRole,
    })
  }

  return (
    <AuthLayout
      title="Join EventHive"
      description="Create your Student or Organizer account to start discovering or hosting events."
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-5">
          <InputField
            label="Full Name"
            id="fullName"
            placeholder="Enter your full name"
            autoComplete="name"
            register={register('fullName', registrationValidation.fullName)}
            error={errors.fullName?.message}
          />

          <InputField
            label="Email Address"
            id="email"
            type="email"
            placeholder="Enter your email address"
            autoComplete="email"
            register={register('email', registrationValidation.email)}
            error={errors.email?.message}
          />

          <PasswordField
            label="Password"
            id="password"
            placeholder="Create a strong password"
            autoComplete="new-password"
            value={password}
            register={register('password', registrationValidation.password)}
            error={errors.password?.message}
            showStrength
          />

          <PasswordField
            label="Confirm Password"
            id="confirmPassword"
            placeholder="Confirm your password"
            autoComplete="new-password"
            register={register('confirmPassword', {
              ...registrationValidation.confirmPassword,
              validate: (value) => value === password || 'Passwords do not match.',
            })}
            error={errors.confirmPassword?.message}
          />
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-heading text-lg font-semibold text-white">
              Account Type
            </h3>
            <span className="text-sm text-slate-400">Admin is internal only</span>
          </div>

          <input
            type="hidden"
            {...register('role', registrationValidation.role)}
            value={selectedRole}
            readOnly
          />
          {errors.role ? <p className="text-sm text-rose-300">{errors.role.message}</p> : null}

          <div className="grid gap-4 md:grid-cols-2">
            {PUBLIC_ROLES.map((role) => (
              <RoleCard
                key={role.value}
                role={role}
                selected={selectedRole === role.value}
                onSelect={(value) => {
                  setSelectedRole(value)
                  setValue('role', value, { shouldValidate: true, shouldDirty: true })
                }}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3 rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-slate-300">Password must include:</p>
          <div className="grid gap-2">
            {PASSWORD_RULES.map((rule) => {
              const passed = rule.test(password)
              return (
                <div key={rule.key} className="flex items-center gap-2 text-sm">
                  <CheckCircle2
                    className={`h-4 w-4 ${passed ? 'text-emerald-300' : 'text-slate-500'}`}
                  />
                  <span className={passed ? 'text-slate-200' : 'text-slate-500'}>
                    {rule.label}
                  </span>
                </div>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-800">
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
            <span className="text-sm font-semibold text-slate-200">{strength.label}</span>
          </div>
        </div>

        <div className="space-y-4">
          <label className="flex items-start gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              {...register('terms', {
                validate: (value) => value || 'You must accept the terms to continue.',
              })}
              className="mt-1 h-4 w-4 rounded border-white/20 bg-white/5 text-cyan-400 focus:ring-cyan-400"
            />
            <span>
              I agree to the Terms of Service and Privacy Policy.
            </span>
          </label>
          {showTermsError || errors.terms ? (
            <p className="text-sm text-rose-300">
              {errors.terms?.message || 'You must accept the terms to continue.'}
            </p>
          ) : null}
        </div>

        <div className="space-y-4">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center rounded-2xl bg-cyan-400 px-5 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Create Account
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            type="button"
            className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-3.5 font-medium text-white transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
          >
            <Chrome className="h-4 w-4 text-cyan-300" />
            Continue with Google
          </motion.button>
        </div>

        <p className="text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-cyan-300 transition hover:text-cyan-200">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}

export default Register
