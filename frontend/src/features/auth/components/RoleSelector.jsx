import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'
import { AUTH_ROLES } from '../constants/roles'

const containerVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: { duration: 0.22, ease: [0.4, 0, 1, 1] },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
  },
}

export function RoleSelector({ onSelectRole, onSignIn }) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="w-full"
    >
      <motion.div variants={itemVariants} className="mb-6">
        <h2 className="text-[28px] leading-tight font-bold tracking-[-0.02em] text-ink-heading sm:text-[31px]">
          Create account
        </h2>
        <p className="mt-1.5 text-[12px] leading-relaxed text-ink-body">
          Select your role to continue to the registration form.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {AUTH_ROLES.map((role) => {
          const Icon = role.icon
          return (
            <motion.button
              key={role.id}
              type="button"
              variants={itemVariants}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.985 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={() => onSelectRole(role.id)}
              className="group flex cursor-pointer items-start gap-3 rounded-xl border border-[#e3e7ee] bg-surface-input/70 p-4 text-left transition-all duration-200 hover:border-brand-accent/60 hover:bg-white hover:shadow-[0_10px_24px_-12px_rgba(11,70,130,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent/40"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-primary/10 text-brand-primary transition-colors duration-200 group-hover:bg-brand-primary group-hover:text-white">
                <Icon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-1 text-[13.5px] font-semibold text-ink-heading group-hover:text-brand-primary">
                  {role.label}
                  <ChevronRight
                    className="h-4 w-4 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-brand-primary"
                    aria-hidden="true"
                  />
                </span>
                <span className="mt-0.5 block text-[11px] leading-snug text-ink-body">
                  {role.cardDescription}
                </span>
              </span>
            </motion.button>
          )
        })}
      </div>

      <motion.p
        variants={itemVariants}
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
