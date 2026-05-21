import { useRef, useEffect, useMemo } from 'react'
import { motion } from 'framer-motion'
import { PARTICLE_COUNT, STAR_COUNT, ENTRANCE_TIMING } from '../constants'

function generateParticles(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 2 + 0.5,
    opacity: Math.random() * 0.4 + 0.1,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 10,
    driftX: (Math.random() - 0.5) * 30,
    driftY: (Math.random() - 0.5) * 20,
  }))
}

function generateStars(count) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 1.5 + 0.3,
    opacity: Math.random() * 0.5 + 0.1,
    twinkle: Math.random() * 4 + 2,
    delay: Math.random() * 5,
  }))
}

export default function Particles({ mouseNormalized }) {
  const containerRef = useRef(null)
  const particles = useMemo(() => generateParticles(PARTICLE_COUNT), [])
  const stars = useMemo(() => generateStars(STAR_COUNT), [])

  useEffect(() => {
    if (!containerRef.current) return
    const mx = mouseNormalized.x * 8
    const my = mouseNormalized.y * 8
    containerRef.current.style.transform = `translate(${mx}px, ${my}px)`
  }, [mouseNormalized.x, mouseNormalized.y])

  return (
    <motion.div
      className="fixed inset-0 z-[1] overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5, delay: ENTRANCE_TIMING.particles }}
    >
      <div ref={containerRef} className="absolute inset-0 transition-transform duration-700 ease-out">
        {/* Dust particles */}
        {particles.map((p) => (
          <div
            key={`dust-${p.id}`}
            className="absolute rounded-full bg-white/60"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animation: `float-dust ${p.duration}s ${p.delay}s infinite ease-in-out`,
              '--drift-x': `${p.driftX}px`,
              '--drift-y': `${p.driftY}px`,
            }}
          />
        ))}

        {/* Stars */}
        {stars.map((s) => (
          <div
            key={`star-${s.id}`}
            className="absolute rounded-full"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background: s.id % 3 === 0
                ? 'rgba(79,124,255,0.8)'
                : s.id % 3 === 1
                  ? 'rgba(139,92,246,0.7)'
                  : 'rgba(255,255,255,0.6)',
              animation: `twinkle ${s.twinkle}s ${s.delay}s infinite ease-in-out`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes float-dust {
          0%, 100% { transform: translate(0, 0); }
          25% { transform: translate(var(--drift-x), calc(var(--drift-y) * 0.5)); }
          50% { transform: translate(calc(var(--drift-x) * 0.5), var(--drift-y)); }
          75% { transform: translate(calc(var(--drift-x) * -0.3), calc(var(--drift-y) * 0.7)); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.3); }
        }
      `}</style>
    </motion.div>
  )
}
