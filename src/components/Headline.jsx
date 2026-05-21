import { motion } from 'framer-motion'
import { ENTRANCE_TIMING } from '../constants'

export default function Headline() {
  return (
    <div className="fixed inset-0 z-[4] flex flex-col items-center justify-between pointer-events-none py-16">
      {/* Top title */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          delay: ENTRANCE_TIMING.headline,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <h1
          className="text-sm font-extralight tracking-[0.4em] uppercase"
          style={{
            color: 'rgba(255,255,255,0.5)',
            textShadow: '0 0 30px rgba(79,124,255,0.15)',
          }}
        >
          ChronoVerse
        </h1>
      </motion.div>

      {/* Center tagline */}
      <motion.div
        className="text-center max-w-2xl px-8"
        style={{ marginTop: '42vh' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 1.2,
          delay: ENTRANCE_TIMING.headline + 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <p
          className="text-2xl md:text-3xl lg:text-4xl font-extralight leading-relaxed tracking-wide"
          style={{
            color: 'rgba(255,255,255,0.7)',
            textShadow: '0 0 40px rgba(79,124,255,0.1)',
          }}
        >
          Travel through the evolution
          <br />
          <span style={{ color: 'rgba(79,124,255,0.6)' }}>of the internet.</span>
        </p>
      </motion.div>

      {/* Spacer */}
      <div />
    </div>
  )
}
