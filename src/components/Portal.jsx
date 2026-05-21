import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { PORTAL_CONFIG, ENTRANCE_TIMING } from '../constants'

const PORTAL_PARTICLE_SIZES = Array.from({ length: 20 }, () => Math.random() * 3 + 1)

export default function Portal({ mouseNormalized }) {
  const portalRef = useRef(null)
  const outerRingRef = useRef(null)
  const innerRingRef = useRef(null)
  const glowRef = useRef(null)
  const energyRing1Ref = useRef(null)
  const energyRing2Ref = useRef(null)
  const coreRef = useRef(null)
  const portalParticlesRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(outerRingRef.current, {
        rotation: 360,
        duration: PORTAL_CONFIG.rotationSpeed,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(innerRingRef.current, {
        rotation: -360,
        duration: PORTAL_CONFIG.rotationSpeed * 0.7,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(energyRing1Ref.current, {
        rotation: 360,
        duration: PORTAL_CONFIG.rotationSpeed * 0.5,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(energyRing2Ref.current, {
        rotation: -360,
        duration: PORTAL_CONFIG.rotationSpeed * 0.35,
        repeat: -1,
        ease: 'none',
      })

      gsap.to(portalRef.current, {
        scale: PORTAL_CONFIG.breathScale.max,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(glowRef.current, {
        opacity: 0.6,
        scale: 1.15,
        duration: PORTAL_CONFIG.pulseInterval,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      gsap.to(coreRef.current, {
        scale: 1.1,
        opacity: 0.9,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      const portalParticleEls = portalParticlesRef.current?.children
      if (portalParticleEls) {
        Array.from(portalParticleEls).forEach((el, i) => {
          const angle = (i / portalParticleEls.length) * Math.PI * 2
          const radius = 100 + Math.random() * 80
          gsap.to(el, {
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            opacity: Math.random() * 0.6 + 0.2,
            duration: 3 + Math.random() * 2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: Math.random() * 2,
          })
        })
      }
    }, portalRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (!portalRef.current) return
    const mx = mouseNormalized.x * 15
    const my = mouseNormalized.y * 15
    gsap.to(portalRef.current, {
      x: mx,
      y: my,
      duration: 0.8,
      ease: 'power2.out',
    })
  }, [mouseNormalized.x, mouseNormalized.y])

  return (
    <motion.div
      className="fixed inset-0 z-[2] flex items-center justify-center pointer-events-none"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1.5,
        delay: ENTRANCE_TIMING.portal,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <div ref={portalRef} className="relative" style={{ width: PORTAL_CONFIG.outerRadius * 2, height: PORTAL_CONFIG.outerRadius * 2 }}>
        {/* Background glow */}
        <div
          ref={glowRef}
          className="absolute rounded-full"
          style={{
            width: PORTAL_CONFIG.glowRadius * 2,
            height: PORTAL_CONFIG.glowRadius * 2,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(79,124,255,0.15) 0%, rgba(139,92,246,0.08) 40%, transparent 70%)',
            filter: 'blur(40px)',
            opacity: 0.4,
          }}
        />

        {/* Outer ring */}
        <div
          ref={outerRingRef}
          className="absolute rounded-full"
          style={{
            width: PORTAL_CONFIG.outerRadius * 2,
            height: PORTAL_CONFIG.outerRadius * 2,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid rgba(79,124,255,0.3)',
            boxShadow: '0 0 30px rgba(79,124,255,0.1), inset 0 0 30px rgba(79,124,255,0.05)',
          }}
        >
          {/* Outer ring accents */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <div
              key={deg}
              className="absolute"
              style={{
                width: '4px',
                height: '4px',
                borderRadius: '50%',
                background: 'rgba(79,124,255,0.8)',
                boxShadow: '0 0 8px rgba(79,124,255,0.6)',
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateX(${PORTAL_CONFIG.outerRadius}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>

        {/* Energy ring 1 */}
        <div
          ref={energyRing1Ref}
          className="absolute rounded-full"
          style={{
            width: PORTAL_CONFIG.outerRadius * 1.7,
            height: PORTAL_CONFIG.outerRadius * 1.7,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid rgba(139,92,246,0.15)',
            boxShadow: '0 0 20px rgba(139,92,246,0.05)',
          }}
        >
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={`e1-${deg}`}
              className="absolute"
              style={{
                width: '12px',
                height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)',
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateX(${PORTAL_CONFIG.outerRadius * 0.85}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>

        {/* Inner ring */}
        <div
          ref={innerRingRef}
          className="absolute rounded-full"
          style={{
            width: PORTAL_CONFIG.innerRadius * 2,
            height: PORTAL_CONFIG.innerRadius * 2,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1.5px solid rgba(79,124,255,0.4)',
            boxShadow: '0 0 40px rgba(79,124,255,0.1), inset 0 0 40px rgba(139,92,246,0.08)',
          }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <div
              key={`inner-${deg}`}
              className="absolute"
              style={{
                width: '3px',
                height: '3px',
                borderRadius: '50%',
                background: 'rgba(139,92,246,0.7)',
                boxShadow: '0 0 6px rgba(139,92,246,0.5)',
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateX(${PORTAL_CONFIG.innerRadius}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>

        {/* Energy ring 2 */}
        <div
          ref={energyRing2Ref}
          className="absolute rounded-full"
          style={{
            width: PORTAL_CONFIG.innerRadius * 1.5,
            height: PORTAL_CONFIG.innerRadius * 1.5,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            border: '1px solid rgba(34,211,238,0.15)',
          }}
        />

        {/* Core */}
        <div
          ref={coreRef}
          className="absolute rounded-full"
          style={{
            width: '80px',
            height: '80px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(79,124,255,0.3) 0%, rgba(139,92,246,0.15) 50%, transparent 70%)',
            boxShadow: '0 0 60px rgba(79,124,255,0.2), 0 0 120px rgba(139,92,246,0.1)',
            filter: 'blur(2px)',
          }}
        />

        {/* Inner core bright point */}
        <div
          className="absolute rounded-full"
          style={{
            width: '8px',
            height: '8px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'rgba(255,255,255,0.8)',
            boxShadow: '0 0 20px rgba(79,124,255,0.6), 0 0 40px rgba(139,92,246,0.3)',
          }}
        />

        {/* Portal particles */}
        <div ref={portalParticlesRef} className="absolute" style={{ left: '50%', top: '50%' }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={`pp-${i}`}
              className="absolute rounded-full"
              style={{
                width: `${PORTAL_PARTICLE_SIZES[i]}px`,
                height: `${PORTAL_PARTICLE_SIZES[i]}px`,
                background: i % 2 === 0 ? 'rgba(79,124,255,0.6)' : 'rgba(139,92,246,0.5)',
                boxShadow: i % 2 === 0
                  ? '0 0 4px rgba(79,124,255,0.4)'
                  : '0 0 4px rgba(139,92,246,0.3)',
                opacity: 0,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}
