import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, CheckCircle2, Lock, Mail, ShieldCheck } from 'lucide-react'
import { FormInput } from '../../../../components/ui/FormInput'
import { Button } from '../../../../components/ui/Button'

const formContainerVariants = {
  hidden: { opacity: 0, x: 28 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    x: 24,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
}

const formItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function AdminRegisterForm({ onSubmit, onBack, onSignIn }) {
  const [formData, setFormData] = useState({
    adminName: '',
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
    if (statusMessage) {
      setStatusMessage(null)
    }
  }

  const validate = () => {
    const nextErrors = {}
    if (!formData.adminName.trim()) {
      nextErrors.adminName = 'Please enter admin name.'
    } else if (formData.adminName.trim().length < 2) {
      nextErrors.adminName = 'Admin name must be at least 2 characters.'
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email ID.'
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email ID.'
    }

    if (!formData.password) {
      nextErrors.password = 'Please create a password.'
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
      const payload = { role: 'admin', ...formData }
      if (onSubmit) {
        await onSubmit(payload)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650))
        setStatusMessage(`Admin account created for ${formData.adminName.trim()}.`)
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
      className="w-full"
    >
      <motion.div variants={formItemVariants} className="mb-5">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold text-brand-link transition-colors hover:text-brand-primary focus:outline-none focus-visible:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Change role
        </button>

        <h2 className="text-[28px] leading-tight font-bold tracking-[-0.02em] text-ink-heading sm:text-[31px]">
          Admin Sign up
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-ink-body">
          Register an administrator account to manage hostel operations.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <motion.div variants={formItemVariants}>
          <FormInput
            id="admin-name"
            name="adminName"
            type="text"
            label="Admin Name"
            placeholder="Admin Name"
            autoComplete="name"
            value={formData.adminName}
            onChange={handleChange}
            icon={ShieldCheck}
            error={errors.adminName}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div variants={formItemVariants}>
          <FormInput
            id="admin-email"
            name="email"
            type="email"
            label="Email ID"
            placeholder="Email ID"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            icon={Mail}
            error={errors.email}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div variants={formItemVariants}>
          <FormInput
            id="admin-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            placeholder="Password"
            autoComplete="new-password"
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

        <motion.div variants={formItemVariants} className="pt-1.5">
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {isSubmitting ? 'Registering admin...' : 'Register as Admin'}
          </Button>
        </motion.div>
      </form>

      <motion.p
        variants={formItemVariants}
        className="mt-7 text-center text-[11.5px] text-ink-body"
      >
        Already have an account?{' '}
        <button
          type="button"
          onClick={onSignIn}
          className="cursor-pointer font-semibold text-brand-link transition-colors hover:text-brand-primary hover:underline focus:outline-none focus-visible:underline"
        >
          Sign in
        </button>
      </motion.p>
    </motion.div>
  )
}
