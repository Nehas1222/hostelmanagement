import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Building2, CheckCircle2, Hash, Lock, Mail, User } from 'lucide-react'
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
      staggerChildren: 0.045,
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

export function StudentRegisterForm({ onSubmit, onBack, onSignIn }) {
  const [formData, setFormData] = useState({
    name: '',
    enrollmentId: '',
    department: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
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
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.'
    } else if (formData.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.'
    }

    if (!formData.enrollmentId.trim()) {
      nextErrors.enrollmentId = 'Please enter your enrollment ID.'
    }

    if (!formData.department.trim()) {
      nextErrors.department = 'Please enter your department.'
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

    if (!formData.confirmPassword) {
      nextErrors.confirmPassword = 'Please confirm your password.'
    } else if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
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
      const payload = { role: 'student', ...formData }
      if (onSubmit) {
        await onSubmit(payload)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650))
        setStatusMessage(`Student account created for ${formData.name.trim()}.`)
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
      <motion.div variants={formItemVariants} className="mb-4">
        <button
          type="button"
          onClick={onBack}
          className="mb-3 inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold text-brand-link transition-colors hover:text-brand-primary focus:outline-none focus-visible:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Change role
        </button>

        <h2 className="text-[26px] leading-tight font-bold tracking-[-0.02em] text-ink-heading sm:text-[29px]">
          Student Sign up
        </h2>
        <p className="mt-1 text-[12px] leading-relaxed text-ink-body">
          Enter your academic and contact details to register.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <motion.div variants={formItemVariants}>
          <FormInput
            id="student-name"
            name="name"
            type="text"
            label="Name"
            placeholder="Name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            icon={User}
            error={errors.name}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div
          variants={formItemVariants}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <FormInput
            id="student-enrollment-id"
            name="enrollmentId"
            type="text"
            label="Enrollment ID"
            placeholder="Enrollment ID"
            value={formData.enrollmentId}
            onChange={handleChange}
            icon={Hash}
            error={errors.enrollmentId}
            disabled={isSubmitting}
          />

          <FormInput
            id="student-department"
            name="department"
            type="text"
            label="Department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
            icon={Building2}
            error={errors.department}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div variants={formItemVariants}>
          <FormInput
            id="student-email"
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

        <motion.div
          variants={formItemVariants}
          className="grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <FormInput
            id="student-password"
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
                className="cursor-pointer rounded px-1 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-brand-primary uppercase transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
              >
                {showPassword ? 'HIDE' : 'SHOW'}
              </button>
            }
          />

          <FormInput
            id="student-confirm-password"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            label="Confirm Password"
            placeholder="Confirm Password"
            autoComplete="new-password"
            value={formData.confirmPassword}
            onChange={handleChange}
            icon={Lock}
            error={errors.confirmPassword}
            disabled={isSubmitting}
            rightElement={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                className="cursor-pointer rounded px-1 py-0.5 text-[10.5px] font-bold tracking-[0.06em] text-brand-primary uppercase transition-colors hover:text-brand-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
              >
                {showConfirmPassword ? 'HIDE' : 'SHOW'}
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
            {isSubmitting ? 'Registering student...' : 'Register as Student'}
          </Button>
        </motion.div>
      </form>

      <motion.p
        variants={formItemVariants}
        className="mt-5 text-center text-[11.5px] text-ink-body"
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
