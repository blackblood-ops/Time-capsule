export const FLOATING_YEARS = [
  { year: '2010', x: -320, y: -180, z: 0.7, size: 'text-sm', delay: 0.3 },
  { year: '2015', x: 280, y: -140, z: 0.85, size: 'text-base', delay: 0.45 },
  { year: '2020', x: -250, y: 160, z: 0.9, size: 'text-lg', delay: 0.6 },
  { year: '2035', x: 300, y: 130, z: 1.0, size: 'text-xl', delay: 0.75 },
  { year: '2050', x: 20, y: -250, z: 1.1, size: 'text-2xl', delay: 0.9 },
]

export const PARTICLE_COUNT = 80
export const STAR_COUNT = 120

export const PORTAL_CONFIG = {
  outerRadius: 220,
  innerRadius: 150,
  glowRadius: 280,
  rotationSpeed: 40,
  breathScale: { min: 0.97, max: 1.03 },
  pulseInterval: 3,
}

export const PARALLAX_INTENSITY = {
  background: 0.02,
  particles: 0.04,
  portal: 0.03,
  years: 0.06,
}

export const ENTRANCE_TIMING = {
  background: 0,
  particles: 0.3,
  portal: 0.5,
  years: 0.8,
  headline: 1.2,
  cta: 1.8,
}
