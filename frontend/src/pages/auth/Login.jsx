import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, LockKeyhole, ShieldCheck, Sparkles } from 'lucide-react'
import AuthLayout from '@/components/auth/AuthLayout'
import InputField from '@/components/auth/InputField'
import PasswordField from '@/components/auth/PasswordField'
import Button from '@/components/auth/Button'
import { getDashboardPath, storeAuthSession } from '@/utils/authSession'

function Login() {
  const [feedback, setFeedback] = useState(null)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      email: '',
      password: '',
      rememberMe: true,
    },
  })

  const password = watch('password', '')

  const sideContent = (
    <div className="mt-10 grid max-w-2xl gap-4">
      <motion.div
        whileHover={{ y: -4 }}
        className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_24px_80px_rgba(2,8,23,0.25)] backdrop-blur"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400">Unified control center</p>
            <h3 className="mt-1 font-heading text-2xl font-semibold text-white">
              Manage everything from one login
            </h3>
          </div>
          <div className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">
            Secure
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {[
            ['Events', '128 live'],
            ['Tickets', '2.4k issued'],
            ['Attendance', '94% verified'],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{label}</p>
              <p className="mt-2 font-heading text-lg font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, text: 'Role-based access' },
          { icon: LockKeyhole, text: 'JWT-ready structure' },
          { icon: Sparkles, text: 'Fast onboarding' },
        ].map((item) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.text}
              whileHover={{ y: -3 }}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur"
            >
              <Icon className="h-5 w-5 text-cyan-300" />
              <p className="mt-3 text-sm text-slate-200">{item.text}</p>
            </motion.div>
          )
        })}
      </div>
    </div>
  )

  const onSubmit = async (values) => {
    setFeedback(null)

    try {
      await new Promise((resolve) => setTimeout(resolve, 900))

      if (values.email.toLowerCase().includes('fail')) {
        throw new Error('Invalid email or password.')
      }

      const response = {
        token: 'eventhive-demo-token',
        user: {
          id: 'user_demo_001',
          name: 'EventHive User',
          email: values.email,
          role: 'student',
        },
      }

      storeAuthSession({
        token: response.token,
        user: response.user,
        rememberMe: values.rememberMe,
      })

      const dashboardPath = getDashboardPath(response.user.role)

      setFeedback({
        type: 'success',
        message: `Welcome back! Session stored. Next dashboard path: ${dashboardPath}`,
      })
    } catch (error) {
      setFeedback({
        type: 'error',
        message: error instanceof Error ? error.message : 'Login failed. Please try again.',
      })
    }
  }

  return (
    <AuthLayout
      variant="split"
      badge="Secure login flow"
      title="Welcome Back to EventHive"
      description="Continue managing and discovering amazing events with EventHive."
      sideContent={sideContent}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {feedback ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-2xl border px-4 py-3 text-sm ${
              feedback.type === 'success'
                ? 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200'
                : 'border-rose-400/20 bg-rose-400/10 text-rose-200'
            }`}
          >
            {feedback.message}
          </motion.div>
        ) : null}

        <InputField
          label="Email Address"
          id="email"
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          register={register('email', {
            required: 'Email Address is required.',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Enter a valid email address.',
            },
          })}
          error={errors.email?.message}
        />

        <PasswordField
          label="Password"
          id="password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={password}
          register={register('password', {
            required: 'Password is required.',
            minLength: {
              value: 8,
              message: 'Password must be at least 8 characters long.',
            },
          })}
          error={errors.password?.message}
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="flex items-center gap-3 text-sm text-slate-300">
            <input
              type="checkbox"
              {...register('rememberMe')}
              className="h-4 w-4 rounded border-white/20 bg-white/5 text-cyan-400 focus:ring-cyan-400"
            />
            Remember me
          </label>

          <a href="#forgot-password" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
            Forgot Password?
          </a>
        </div>

        <div className="space-y-3 pt-1">
          <Button type="submit" loading={isSubmitting}>
            Login
          </Button>

          <Button type="button" variant="secondary">
            Continue with Google
          </Button>
        </div>

        <p className="text-center text-sm text-slate-400">
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-cyan-300 transition hover:text-cyan-200">
            Create Account
          </Link>
        </p>

        <p className="text-center text-xs leading-5 text-slate-500">
          Login is email + password only. Role-based routing is prepared internally after
          the backend returns the user profile.
        </p>
      </form>
    </AuthLayout>
  )
}

export default Login
