import { motion } from 'motion/react'

export function AuthDecorShapes() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Large primary top-left blue sphere */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0, x: -30, y: -20 }}
        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="sphere-main absolute -top-[22vh] -left-[8vw] hidden h-[105vh] min-h-[620px] w-[105vh] min-w-[620px] rounded-full lg:block"
      />

      {/* Mobile / tablet curved top backdrop */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="sphere-main absolute -top-[190px] left-1/2 h-[420px] w-[140%] -translate-x-1/2 rounded-b-[100%] sm:h-[430px] lg:hidden"
      />

      {/* Bottom-left overlapping sphere */}
      <motion.div
        initial={{ scale: 0.78, opacity: 0, y: 36 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: [0, -8, 0],
        }}
        transition={{
          scale: { duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.7, delay: 0.15 },
          y: {
            duration: 7,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: 0.8,
          },
        }}
        className="sphere-bottom-left absolute -bottom-[18vh] -left-[7vw] hidden h-[46vh] min-h-[260px] w-[46vh] min-w-[260px] rounded-full lg:block"
      />

      {/* Floating mid-bottom-left glossy sphere */}
      <motion.div
        initial={{ scale: 0.72, opacity: 0, y: 30 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: [0, -10, 0],
          x: [0, 4, 0],
        }}
        transition={{
          scale: { duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.65, delay: 0.25 },
          y: {
            duration: 6.2,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: 0.9,
          },
          x: {
            duration: 8.5,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
            delay: 0.9,
          },
        }}
        className="sphere-floating absolute bottom-[4vh] left-[25vw] hidden h-[34vh] min-h-[190px] w-[34vh] min-w-[190px] rounded-full lg:block"
      />

      {/* Small bottom-right corner accent sphere */}
      <motion.div
        initial={{ scale: 0.75, opacity: 0, x: 24, y: 24 }}
        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="sphere-corner-right absolute -right-[82px] -bottom-[92px] h-[185px] w-[185px] rounded-full sm:-right-[74px] sm:-bottom-[86px] sm:h-[200px] sm:w-[200px] lg:-right-[6vw] lg:-bottom-[12vh] lg:h-[32vh] lg:w-[32vh]"
      />
    </div>
  )
}
