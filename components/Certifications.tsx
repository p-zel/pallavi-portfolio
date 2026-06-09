'use client'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { CheckCircle, ExternalLink } from 'lucide-react'
import { certifications } from '@/data/certifications'

const FILTERS = ['All', 'CompTIA', 'EC-Council', 'Cisco', 'Other']

const colorForIssuer = (issuer: string) => {
  if (issuer.includes('CompTIA'))    return '#DC2626'
  if (issuer.includes('EC-Council')) return '#EF4444'
  if (issuer.includes('Cisco'))      return '#B91C1C'
  return '#DC2626'
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? certifications
    : certifications.filter(c => {
        if (active === 'CompTIA')    return c.issuer.includes('CompTIA')
        if (active === 'EC-Council') return c.issuer.includes('EC-Council')
        if (active === 'Cisco')      return c.issuer.includes('Cisco')
        return !['CompTIA','EC-Council','Cisco'].some(i => c.issuer.includes(i))
      })

  return (
    <section id="certifications" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#8B5CF6' }}>
            Credentials
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-4" style={{ color: 'var(--txt)' }}>
            Certifications <span style={{background:'linear-gradient(135deg,#8B5CF6,#EC4899)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Wall</span>
          </h2>
          {/* Filter tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setActive(f)}
                className="px-4 py-2 rounded-full font-outfit font-bold text-[12px] tracking-wide transition-all duration-200"
                style={active === f
                  ? { background: 'var(--accent)', color: 'white', boxShadow: '0 4px 16px rgba(220,38,38,0.3)' }
                  : { background: 'var(--bg-card)', color: 'var(--txt-3)', border: '1px solid var(--bdr)' }}>
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <AnimatePresence mode="popLayout">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((cert, i) => {
              const color = colorForIssuer(cert.issuer)
              return (
                <motion.div key={cert.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.06 }}
                  className="group relative rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--bdr)',
                    boxShadow: 'var(--shd-sm)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = `${color}32`
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = `0 12px 36px ${color}12`
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--bdr)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'var(--shd-sm)'
                  }}>
                  <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${color}, ${color}50)` }} />

                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center font-outfit font-black text-xs text-center leading-tight"
                        style={{ background: `${color}10`, border: `2px solid ${color}25`, color }}>
                        {cert.badge}
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" style={{ color: '#22C55E' }} />
                        <span className="font-outfit text-[10px] font-bold tracking-wider" style={{ color: '#22C55E' }}>VERIFIED</span>
                      </div>
                    </div>

                    <h3 className="font-outfit font-bold text-base mb-1" style={{ color: 'var(--txt)' }}>{cert.name}</h3>
                    <p className="font-dm text-xs mb-2" style={{ color }}>{cert.issuer}</p>
                    <p className="font-dm text-xs leading-relaxed mb-4" style={{ color: 'var(--txt-3)' }}>{cert.description}</p>

                    <div className="flex items-center justify-between">
                      <span className="font-outfit text-[11px] font-semibold" style={{ color: 'var(--txt-4)' }}>{cert.year}</span>
                      {cert.verifyUrl && cert.verifyUrl !== '#' && (
                        <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-outfit text-[11px] font-semibold transition-all"
                          style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}
                          onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = 'white' }}
                          onMouseLeave={e => { e.currentTarget.style.background = `${color}10`; e.currentTarget.style.color = color }}>
                          <ExternalLink className="w-3 h-3" /> Verify
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </AnimatePresence>
      </div>
    </section>
  )
}
