import { AnimatePresence, motion } from 'motion/react'

const containerVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
}

export function AuthWelcomePanel({
  mode = 'login',
  title = 'WELCOME',
  subtitle = 'HOSTEL MANAGEMENT',
  description = 'Manage rooms, resident check-ins, attendance, and daily operations smoothly from one unified dashboard.',
}) {
  return (
    <div className="relative z-10 flex flex-col justify-center px-8 pt-12 pb-16 text-white sm:px-12 lg:min-h-screen lg:justify-center lg:px-16 lg:pb-36 xl:px-24 2xl:px-32">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={mode}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <motion.h1
            variants={itemVariants}
            className="text-[32px] leading-none font-extrabold tracking-[0.04em] uppercase drop-shadow-sm sm:text-[38px] lg:text-[46px] xl:text-[52px]"
          >
            {title}
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-2.5 text-[12.5px] font-semibold tracking-[0.14em] text-white/95 uppercase sm:text-[13.5px] xl:text-[14.5px]"
          >
            {subtitle}
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="mt-3 max-w-[300px] text-[10.5px] leading-[1.6] font-normal text-white/80 sm:text-[11px] xl:text-[11.5px]"
          >
            {description}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
