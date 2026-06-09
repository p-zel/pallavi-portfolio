'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { n: 500, suffix: '+', label: 'Students Trained',    sub: 'Across bootcamps & corporates',   color: '#DC2626' },
  { n: 50,  suffix: '+', label: 'Workshops Delivered', sub: 'Corporate & academic sessions',   color: '#F97316' },
  { n: 15,  suffix: '+', label: 'Certifications',      sub: 'Industry-recognized credentials', color: '#8B5CF6' },
  { n: 3,   suffix: '+', label: 'Years Experience',    sub: 'SOC, training & consulting',      color: '#22C55E' },
]

function Counter({ n, suffix }: { n: number; suffix: string }) {
  const [v, setV] = useState(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  useEffect(() => {
    if (!inView) return
    const steps = 60; let cur = 0
    const t = setInterval(() => {
      cur += n / steps
      if (cur >= n) { setV(n); clearInterval(t) } else setV(Math.floor(cur))
    }, 1800 / steps)
    return () => clearInterval(t)
  }, [inView, n])
  return <span ref={ref}>{v}{suffix}</span>
}

export default function ImpactNumbers() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="relative py-12 overflow-hidden section-sep"
      style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }}>

      {/* Subtle gradient band */}
      <div className="absolute inset-y-0 inset-x-0 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, rgba(220,38,38,0.03) 0%, rgba(239,68,68,0.02) 50%, rgba(185,28,28,0.03) 100%)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ n, suffix, label, sub, color }, i) => (
            <motion.div key={label}
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="group relative flex flex-col items-center justify-center py-10 px-6 text-center rounded-2xl cursor-default transition-all duration-300"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bdr)',
                boxShadow: 'var(--shd-sm)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${color}35`
                e.currentTarget.style.boxShadow = `0 8px 32px ${color}15`
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--bdr)'
                e.currentTarget.style.boxShadow = 'var(--shd-sm)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}>
              {/* Top accent */}
              <div className="absolute top-0 inset-x-0 h-0.5 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

              <div className="font-bebas text-[clamp(48px,6vw,72px)] leading-none tracking-wide" style={{ color }}>
                <Counter n={n} suffix={suffix} />
              </div>
              <p className="font-outfit font-bold text-base mt-2" style={{ color: 'var(--txt)' }}>{label}</p>
              <p className="font-dm text-xs mt-1 leading-relaxed" style={{ color: 'var(--txt-4)' }}>{sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
