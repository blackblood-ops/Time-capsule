import { useTransform, useSpring } from 'framer-motion'

export function useParallax(mouseX, mouseY, intensity = 1) {
  const config = { stiffness: 50, damping: 30, mass: 1 }

  const x = useSpring(
    useTransform(mouseX, [-1, 1], [-20 * intensity, 20 * intensity]),
    config
  )
  const y = useSpring(
    useTransform(mouseY, [-1, 1], [-20 * intensity, 20 * intensity]),
    config
  )

  return { x, y }
}
