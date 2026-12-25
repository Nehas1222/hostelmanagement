import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, CheckCircle2, Lock, User } from 'lucide-react'
import { FormInput } from '../../../components/ui/FormInput'
import { Button } from '../../../components/ui/Button'

const formContainerVariants = {
  hidden: { opacity: 0, x: -28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.055,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
  },
}

const formItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

export function LoginForm({
  onSubmit,
  onForgotPassword,
  onOtherSignIn,
  onSignUp,
}) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: true,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (statusMessage) {
      setStatusMessage(null)
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.username.trim()) {
      nextErrors.username = 'Please enter your username.'
    }
    if (!formData.password) {
      nextErrors.password = 'Please enter your password.'
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }
    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setIsSubmitting(true)
    setStatusMessage(null)

    try {
      if (onSubmit) {
        await onSubmit(formData)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650))
        setStatusMessage(`Signed in successfully as ${formData.username.trim()}.`)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      variants={formContainerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative z-10 mx-auto flex w-full max-w-[440px] flex-col justify-center px-8 pt-6 pb-10 sm:px-12 lg:min-h-screen lg:max-w-[460px] lg:px-10 lg:py-14 xl:px-12"
    >
      <motion.div variants={formItemVariants} className="mb-6">
        <h2 className="text-[28px] leading-tight font-bold tracking-[-0.02em] text-ink-heading sm:text-[31px]">
          Sign in
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-ink-body">
          Sign in with your account credentials to continue.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <motion.div variants={formItemVariants}>
          <FormInput
            id="username"
            name="username"
            type="text"
            label="User Name"
            placeholder="User Name"
            autoComplete="username"
            value={formData.username}
            onChange={handleChange}
            icon={User}
            error={errors.username}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div variants={formItemVariants}>
          <FormInput
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Password"
            autoComplete="current-password"
            value={formData.password}
            onChange={handleChange}
            icon={Lock}
            error={errors.password}
            disabled={isSubmitting}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="cursor-pointer rounded px-1 py-0.5 text-[11px] font-bold tracking-[0.06em] text-brand-primary uppercase transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
              >
                {showPassword ? 'HIDE' : 'SHOW'}
              </button>
            }
          />
        </motion.div>

        <motion.div
          variants={formItemVariants}
          className="flex items-center justify-between pt-0.5 pb-1"
        >
          <label className="group flex cursor-pointer items-center gap-2 select-none">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <input
                type="checkbox"
                name="rememberMe"
                checked={formData.rememberMe}
                onChange={handleChange}
                className="peer sr-only"
              />
              <span className="h-4 w-4 rounded-[4px] border border-[#9aa3af] bg-white transition-all duration-150 peer-checked:border-brand-primary peer-checked:bg-brand-primary peer-focus-visible:ring-2 peer-focus-visible:ring-brand-accent/40 group-hover:border-brand-primary" />
              <Check
                className="pointer-events-none absolute h-3 w-3 scale-0 text-white transition-transform duration-150 peer-checked:scale-100"
                strokeWidth={3}
                aria-hidden="true"
              />
            </span>
            <span className="text-[11.5px] font-medium text-ink-body transition-colors group-hover:text-ink-heading">
              Remember me
            </span>
          </label>

          <button
            type="button"
            onClick={onForgotPassword}
            className="cursor-pointer text-[11.5px] font-semibold text-brand-link transition-colors hover:text-brand-primary hover:underline focus:outline-none focus-visible:underline"
          >
            Forgot Password?
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {statusMessage && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -6, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 overflow-hidden rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-[12px] font-medium text-emerald-700"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div variants={formItemVariants} className="pt-1">
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {isSubmitting ? 'Signing in...' : 'Sign in'}
          </Button>
        </motion.div>
      </form>

      <motion.div
        variants={formItemVariants}
        className="my-4 flex items-center gap-3"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-[#e5e7eb]" />
        <span className="text-[11px] font-medium text-ink-muted">Or</span>
        <span className="h-px flex-1 bg-[#e5e7eb]" />
      </motion.div>

      <motion.div variants={formItemVariants}>
        <Button type="button" variant="outline" onClick={onOtherSignIn}>
          Sign in with other
        </Button>
      </motion.div>

      <motion.p
        variants={formItemVariants}
        className="mt-7 text-center text-[11.5px] text-ink-body"
      >
        Don&apos;t have an account?{' '}
        <button
          type="button"
          onClick={onSignUp}
          className="cursor-pointer font-semibold text-brand-link transition-colors hover:text-brand-primary hover:underline focus:outline-none focus-visible:underline"
        >
          Sign up
        </button>
      </motion.p>
    </motion.div>
  )
}
