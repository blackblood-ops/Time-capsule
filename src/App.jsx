import { useState, useEffect } from 'react'
import Background from './components/Background'
import Particles from './components/Particles'
import Portal from './components/Portal'
import FloatingYears from './components/FloatingYears'
import CustomCursor from './components/CustomCursor'
import Headline from './components/Headline'
import CTAButton from './components/CTAButton'

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mouseNormalized, setMouseNormalized] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setMouseNormalized({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050508]">
      <Background />
      <Particles mouseNormalized={mouseNormalized} />
      <Portal mouseNormalized={mouseNormalized} />
      <FloatingYears mouseNormalized={mouseNormalized} />
      <Headline />
      <CTAButton />
      <CustomCursor mousePosition={mousePosition} />
    </div>
  )
}
