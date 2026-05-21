import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ENTRANCE_TIMING } from '../constants'

export default function CTAButton() {
  const btnRef = useRef(null)
  const [hover, setHover] = useState(false)
  const [lightPos, setLightPos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e) => {
    if (!btnRef.current) return
    const rect = btnRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setLightPos({ x, y })

    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const dx = (e.clientX - centerX) * 0.15
    const dy = (e.clientY - centerY) * 0.15
    btnRef.current.style.transform = `translate(${dx}px, ${dy}px)`
  }

  const handleMouseLeave = () => {
    setHover(false)
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate(0, 0)'
    }
  }

  return (
    <motion.div
      className="fixed bottom-20 left-1/2 z-[5]"
      style={{ x: '-50%' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 1,
        delay: ENTRANCE_TIMING.cta,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <button
        ref={btnRef}
        className="relative px-10 py-4 rounded-full overflow-hidden pointer-events-auto transition-all duration-500"
        data-cursor-hover
        style={{
          background: hover
            ? 'rgba(79,124,255,0.1)'
            : 'rgba(255,255,255,0.03)',
          border: hover
            ? '1px solid rgba(79,124,255,0.4)'
            : '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          boxShadow: hover
            ? '0 0 40px rgba(79,124,255,0.12), 0 0 80px rgba(79,124,255,0.06)'
            : 'none',
        }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={handleMouseLeave}
        onMouseMove={handleMouseMove}
      >
        {/* Light follow effect */}
        <div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 pointer-events-none"
          style={{
            opacity: hover ? 0.6 : 0,
            background: `radial-gradient(circle 80px at ${lightPos.x}% ${lightPos.y}%, rgba(79,124,255,0.2), transparent)`,
          }}
        />

        <span
          className="relative text-sm font-light tracking-[0.25em] uppercase transition-colors duration-500"
          style={{
            color: hover ? 'rgba(79,124,255,0.9)' : 'rgba(255,255,255,0.5)',
            textShadow: hover ? '0 0 15px rgba(79,124,255,0.3)' : 'none',
          }}
        >
          Enter the Internet
        </span>
      </button>
    </motion.div>
  )
}
