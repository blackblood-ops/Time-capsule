import { useRef, useEffect, useState } from 'react'

export default function CustomCursor({ mousePosition }) {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [isHovering, setIsHovering] = useState(false)
  const ringPos = useRef({ x: 0, y: 0 })
  const rafRef = useRef(null)
  const mouseRef = useRef(mousePosition)
  const hoverRef = useRef(isHovering)

  useEffect(() => {
    mouseRef.current = mousePosition
  }, [mousePosition])

  useEffect(() => {
    hoverRef.current = isHovering
  }, [isHovering])

  useEffect(() => {
    const tick = () => {
      const mp = mouseRef.current
      const hovering = hoverRef.current

      ringPos.current.x += (mp.x - ringPos.current.x) * 0.12
      ringPos.current.y += (mp.y - ringPos.current.y) * 0.12

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mp.x - 4}px, ${mp.y - 4}px)`
      }
      if (ringRef.current) {
        const size = hovering ? 48 : 32
        ringRef.current.style.transform = `translate(${ringPos.current.x - size / 2}px, ${ringPos.current.y - size / 2}px)`
        ringRef.current.style.width = `${size}px`
        ringRef.current.style.height = `${size}px`
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  useEffect(() => {
    const handleEnter = () => setIsHovering(true)
    const handleLeave = () => setIsHovering(false)

    const interactives = document.querySelectorAll('button, a, [data-cursor-hover]')
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleEnter)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleEnter)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  return (
    <div className="fixed inset-0 z-[100] pointer-events-none">
      <div
        ref={dotRef}
        className="absolute top-0 left-0 rounded-full transition-[width,height,background] duration-300"
        style={{
          width: isHovering ? '10px' : '8px',
          height: isHovering ? '10px' : '8px',
          background: isHovering
            ? 'rgba(79,124,255,1)'
            : 'rgba(255,255,255,0.9)',
          boxShadow: isHovering
            ? '0 0 15px rgba(79,124,255,0.6), 0 0 30px rgba(79,124,255,0.3)'
            : '0 0 8px rgba(255,255,255,0.3)',
        }}
      />

      <div
        ref={ringRef}
        className="absolute top-0 left-0 rounded-full transition-[width,height,border-color,box-shadow] duration-500"
        style={{
          width: '32px',
          height: '32px',
          border: isHovering
            ? '1.5px solid rgba(79,124,255,0.5)'
            : '1px solid rgba(255,255,255,0.2)',
          boxShadow: isHovering
            ? '0 0 20px rgba(79,124,255,0.15)'
            : 'none',
        }}
      />
    </div>
  )
}
