import { motion } from 'motion/react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.18,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export function AuthWelcomePanel({
  title = 'WELCOME',
  subtitle = 'HOSTEL MANAGEMENT',
  description = 'Manage rooms, resident check-ins, attendance, and daily operations smoothly from one unified dashboard.',
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex flex-col justify-center px-8 pt-12 pb-16 text-white sm:px-12 lg:min-h-[540px] lg:justify-start lg:px-12 lg:pt-32 lg:pb-12 xl:px-16"
    >
      <motion.h1
        variants={itemVariants}
        className="text-[32px] leading-none font-extrabold tracking-[0.04em] uppercase drop-shadow-sm sm:text-[38px] lg:text-[42px]"
      >
        {title}
      </motion.h1>

      <motion.p
        variants={itemVariants}
        className="mt-2.5 text-[12.5px] font-semibold tracking-[0.14em] text-white/95 uppercase sm:text-[13.5px]"
      >
        {subtitle}
      </motion.p>

      <motion.p
        variants={itemVariants}
        className="mt-4 max-w-[300px] text-[12px] leading-[1.7] font-normal text-white/80 sm:text-[12.5px]"
      >
        {description}
      </motion.p>
    </motion.div>
  )
}
