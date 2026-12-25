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
        className="sphere-main absolute -top-[160px] -left-[120px] hidden h-[600px] w-[600px] rounded-full lg:block xl:-top-[175px] xl:-left-[130px] xl:h-[640px] xl:w-[640px]"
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
        className="sphere-bottom-left absolute -bottom-[115px] -left-[95px] hidden h-[270px] w-[270px] rounded-full lg:block"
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
        className="sphere-floating absolute bottom-[18px] left-[250px] hidden h-[195px] w-[195px] rounded-full lg:block xl:left-[268px] xl:h-[212px] xl:w-[212px]"
      />

      {/* Small bottom-right corner accent sphere */}
      <motion.div
        initial={{ scale: 0.75, opacity: 0, x: 24, y: 24 }}
        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
        className="sphere-corner-right absolute -right-[82px] -bottom-[92px] h-[185px] w-[185px] rounded-full sm:-right-[74px] sm:-bottom-[86px] sm:h-[200px] sm:w-[200px]"
      />
    </div>
  )
}
