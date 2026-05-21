import { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { FLOATING_YEARS, ENTRANCE_TIMING } from '../constants'

function YearBadge({ data, mouseNormalized }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!ref.current) return

    gsap.to(ref.current, {
      y: '+=12',
      duration: 3 + Math.random() * 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    gsap.to(ref.current, {
      x: `+=${(Math.random() - 0.5) * 16}`,
      duration: 4 + Math.random() * 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: Math.random(),
    })
  }, [])

  useEffect(() => {
    if (!ref.current) return
    const parallaxX = mouseNormalized.x * 20 * data.z
    const parallaxY = mouseNormalized.y * 20 * data.z
    gsap.to(ref.current, {
      x: data.x + parallaxX,
      y: data.y + parallaxY,
      duration: 0.6,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }, [mouseNormalized.x, mouseNormalized.y, data.x, data.y, data.z])

  return (
    <motion.div
      ref={ref}
      className="absolute pointer-events-auto"
      style={{
        left: '50%',
        top: '50%',
        x: data.x,
        y: data.y,
        scale: data.z,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: data.z }}
      transition={{
        duration: 0.8,
        delay: ENTRANCE_TIMING.years + data.delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative px-5 py-2.5 rounded-xl transition-all duration-500"
        style={{
          background: hovered
            ? 'rgba(79,124,255,0.12)'
            : 'rgba(255,255,255,0.03)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: hovered
            ? '1px solid rgba(79,124,255,0.3)'
            : '1px solid rgba(255,255,255,0.06)',
          boxShadow: hovered
            ? '0 0 30px rgba(79,124,255,0.15), inset 0 0 20px rgba(79,124,255,0.05)'
            : '0 0 20px rgba(0,0,0,0.2)',
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
        }}
      >
        <span
          className={`${data.size} font-light tracking-[0.2em] transition-all duration-500`}
          style={{
            color: hovered ? 'rgba(79,124,255,0.9)' : 'rgba(255,255,255,0.4)',
            textShadow: hovered ? '0 0 20px rgba(79,124,255,0.3)' : 'none',
          }}
        >
          {data.year}
        </span>
      </div>
    </motion.div>
  )
}

export default function FloatingYears({ mouseNormalized }) {
  return (
    <div className="fixed inset-0 z-[3] pointer-events-none flex items-center justify-center">
      {FLOATING_YEARS.map((yearData) => (
        <YearBadge
          key={yearData.year}
          data={yearData}
          mouseNormalized={mouseNormalized}
        />
      ))}
    </div>
  )
}
