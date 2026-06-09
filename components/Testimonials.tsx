'use client'
import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'
import { testimonials } from '@/data/testimonials'

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)

  const prev = () => { setDir(-1); setIdx(i => (i - 1 + testimonials.length) % testimonials.length) }
  const next = () => { setDir(1);  setIdx(i => (i + 1) % testimonials.length) }
  useEffect(() => { const t = setInterval(next, 5500); return () => clearInterval(t) }, [idx])

  const t = testimonials[idx]

  /* Show 3 preview dots with adjacent cards visible */
  const visible = [-1, 0, 1].map(offset =>
    testimonials[(idx + offset + testimonials.length) % testimonials.length]
  )

  return (
    <section id="testimonials" ref={ref} className="relative py-12 grid-dots section-sep"
      style={{ background: 'var(--bg-alt)', transition: 'background 0.3s ease' }}>
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(220,38,38,0.22),transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Compact header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex items-center justify-between mb-8">
          <div>
            <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-1"
              style={{ color: '#EAB308' }}>Student Testimonials</p>
            <h2 className="font-bebas text-[clamp(28px,3.5vw,46px)] leading-none tracking-wide" style={{ color: 'var(--txt)' }}>
              What Students{' '}
              <span style={{ background: 'linear-gradient(135deg,#DC2626,#F97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Say
              </span>
            </h2>
          </div>
          {/* Navigation arrows */}
          <div className="flex items-center gap-2">
            <button onClick={prev}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bdr)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.background='var(--accent-bg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--bdr)'; e.currentTarget.style.background='var(--bg-card)' }}>
              <ChevronLeft className="w-4 h-4" style={{ color: 'var(--txt-3)' }} />
            </button>
            <button onClick={next}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bdr)' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor='var(--accent)'; e.currentTarget.style.background='var(--accent-bg)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor='var(--bdr)'; e.currentTarget.style.background='var(--bg-card)' }}>
              <ChevronRight className="w-4 h-4" style={{ color: 'var(--txt-3)' }} />
            </button>
          </div>
        </motion.div>

        {/* 3-column compact cards */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.15 }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visible.map((item, pos) => {
              const isCenter = pos === 1
              return (
                <motion.div key={item.id}
                  animate={{ scale: isCenter ? 1 : 0.95, opacity: isCenter ? 1 : 0.55 }}
                  transition={{ duration: 0.3 }}
                  className="relative rounded-2xl overflow-hidden transition-all duration-300 cursor-default"
                  style={{
                    background: 'var(--bg-card)',
                    border: `1px solid ${isCenter ? `${item.accentColor}30` : 'var(--bdr)'}`,
                    boxShadow: isCenter ? `0 8px 32px ${item.accentColor}12` : 'var(--shd-sm)',
                  }}>

                  {/* Top bar */}
                  <div className="h-0.5" style={{ background: isCenter ? `linear-gradient(90deg,${item.accentColor},${item.accentColor}60)` : 'var(--sep)' }} />

                  <div className="p-4">
                    {/* Quote icon */}
                    <Quote className="w-5 h-5 mb-3 opacity-25" style={{ color: item.accentColor }} />

                    {/* Quote text */}
                    <p className="font-dm text-[12px] leading-relaxed mb-4 line-clamp-4" style={{ color: 'var(--txt-3)' }}>
                      &ldquo;{item.text}&rdquo;
                    </p>

                    {/* Stars */}
                    <div className="flex items-center gap-0.5 mb-3">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" style={{ color: '#EAB308' }} />
                      ))}
                    </div>

                    {/* Author */}
                    <div className="flex items-center gap-2.5 pt-3" style={{ borderTop: '1px solid var(--sep)' }}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-manrope font-black text-white text-xs flex-shrink-0"
                        style={{ background: `linear-gradient(135deg,${item.accentColor},${item.accentColor}80)` }}>
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-manrope font-bold text-[12px] truncate" style={{ color: 'var(--txt)' }}>{item.name}</p>
                        <p className="font-dm text-[10px] truncate" style={{ color: 'var(--txt-4)' }}>
                          {item.role} · <span style={{ color: item.accentColor }}>{item.company}</span>
                        </p>
                      </div>
                    </div>

                    {/* Training badge */}
                    <div className="mt-2">
                      <span className="font-outfit font-bold text-[9px] tracking-wider uppercase px-2 py-0.5 rounded-full"
                        style={{ background: `${item.accentColor}10`, color: item.accentColor, border: `1px solid ${item.accentColor}22` }}>
                        {item.trainingCompleted}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i) }}
                className="rounded-full transition-all duration-200"
                style={{ width: i === idx ? 20 : 6, height: 6, background: i === idx ? 'var(--accent)' : 'var(--bdr-2)' }} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
