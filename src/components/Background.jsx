import { motion } from 'framer-motion'
import { ENTRANCE_TIMING } from '../constants'

export default function Background() {
  return (
    <motion.div
      className="fixed inset-0 z-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: ENTRANCE_TIMING.background }}
    >
      {/* Base */}
      <div className="absolute inset-0 bg-[#050508]" />

      {/* Radial center glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(79,124,255,0.06) 0%, rgba(139,92,246,0.03) 40%, transparent 70%)',
        }}
      />

      {/* Top ambient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(139,92,246,0.05) 0%, transparent 60%)',
        }}
      />

      {/* Bottom ambient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 30% at 50% 100%, rgba(79,124,255,0.04) 0%, transparent 50%)',
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(5,5,8,0.8) 100%)',
        }}
      />
    </motion.div>
  )
}
