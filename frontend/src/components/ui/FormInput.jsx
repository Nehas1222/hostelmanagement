import { AnimatePresence, motion } from 'motion/react'

export function FormInput({
  id,
  name,
  type = 'text',
  label,
  placeholder,
  value,
  onChange,
  icon: Icon,
  rightElement,
  error,
  autoComplete,
  disabled = false,
}) {
  return (
    <div className="w-full">
      {/* {label && (
        <label htmlFor={id} className="sr-only">
          {label}
        </label>
        // 
      )} */}
      <div
        className={`group flex h-12 w-full items-center gap-3 rounded-lg border px-4 transition-all duration-200 ${
          error
            ? 'border-red-400 bg-red-50/60 focus-within:border-red-500 focus-within:ring-2 focus-within:ring-red-200'
            : 'border-transparent bg-surface-input hover:bg-[#eceef2] focus-within:border-brand-accent/40 focus-within:bg-white focus-within:ring-2 focus-within:ring-brand-accent/20'
        }`}
      >
        {Icon && (
          <Icon
            className={`h-[18px] w-[18px] shrink-0 transition-colors duration-200 ${
              error
                ? 'text-red-500'
                : 'text-ink-heading/85 group-focus-within:text-brand-primary'
            }`}
            strokeWidth={2.2}
            aria-hidden="true"
          />
        )}
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="h-full w-full bg-transparent text-[13.5px] text-ink-heading placeholder:text-ink-body/75 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60"
        />
        {rightElement && <div className="shrink-0">{rightElement}</div>}
      </div>

      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mt-1.5 overflow-hidden pl-1 text-[11.5px] font-medium text-red-600"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
