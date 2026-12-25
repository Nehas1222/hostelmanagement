import { motion } from 'motion/react'
import { Loader2 } from 'lucide-react'

const variantClasses = {
  primary:
    'bg-brand-primary text-white shadow-[0_6px_18px_-4px_rgba(11,70,130,0.45)] hover:bg-brand-primary-hover focus-visible:ring-brand-accent/40',
  outline:
    'border border-[#6d7682] bg-white text-ink-heading hover:border-brand-primary hover:bg-[#f6f9fd] hover:text-brand-primary focus-visible:ring-brand-accent/30',
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <motion.button
      type={type}
      disabled={disabled || isLoading}
      whileHover={{ y: disabled || isLoading ? 0 : -1.5 }}
      whileTap={{ scale: disabled || isLoading ? 1 : 0.985 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-[13.5px] font-semibold tracking-[0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-65 ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {isLoading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </motion.button>
  )
}
