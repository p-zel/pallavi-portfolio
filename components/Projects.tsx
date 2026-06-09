'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight, Wrench, Target, Lightbulb, TrendingUp } from 'lucide-react'
import { caseStudies } from '@/data/caseStudies'

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-10">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#EF4444' }}>
            Featured Work
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-4" style={{ color: 'var(--txt)' }}>
            Project <span style={{background:'linear-gradient(135deg,#EF4444,#F97316)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Case Studies</span>
          </h2>
          <p className="font-dm text-base max-w-xl leading-relaxed" style={{ color: 'var(--txt-3)' }}>
            Real engagements, real outcomes. Each project tells the full story: the problem, the approach, and the measurable result.
          </p>
        </motion.div>

        <div className="space-y-5">
          {caseStudies.map(({ id, number, title, category, tagline, problem, approach, tools, outcome, metric, accentColor }, i) => (
            <motion.div key={id}
              initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 }}
              className="group rounded-2xl overflow-hidden transition-all duration-300"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bdr)',
                boxShadow: 'var(--shd-sm)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${accentColor}30`
                e.currentTarget.style.boxShadow = `0 12px 40px ${accentColor}10`
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--bdr)'
                e.currentTarget.style.boxShadow = 'var(--shd-sm)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}>

              {/* Top bar */}
              <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${accentColor}, ${accentColor}60)` }} />

              <div className="p-6 grid lg:grid-cols-[auto_1fr_1fr_1fr] gap-6 items-start">
                {/* Number + title */}
                <div className="lg:w-48">
                  <div className="font-bebas text-[56px] leading-none tracking-wide opacity-10" style={{ color: accentColor }}>
                    {number}
                  </div>
                  <span className="inline-block px-2.5 py-1 rounded-full font-outfit font-bold text-[10px] tracking-wider uppercase mb-2"
                    style={{ background: `${accentColor}10`, color: accentColor, border: `1px solid ${accentColor}22` }}>
                    {category}
                  </span>
                  <h3 className="font-bebas text-xl leading-tight tracking-wide" style={{ color: 'var(--txt)' }}>{title}</h3>
                  <p className="font-dm text-[12px] mt-1 leading-relaxed" style={{ color: 'var(--txt-4)' }}>{tagline}</p>
                  {/* Metric */}
                  <div className="mt-3 px-3 py-2 rounded-xl text-center"
                    style={{ background: `${accentColor}08`, border: `1px solid ${accentColor}20` }}>
                    <p className="font-bebas text-2xl" style={{ color: accentColor }}>{metric}</p>
                    <p className="font-dm text-[9px] uppercase tracking-wider mt-0.5" style={{ color: 'var(--txt-4)' }}>Impact</p>
                  </div>
                </div>

                {/* Problem */}
                <div className="rounded-xl p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-3.5 h-3.5" style={{ color: accentColor }} />
                    <span className="font-outfit font-bold text-[10px] tracking-widest uppercase" style={{ color: 'var(--txt-4)' }}>Problem</span>
                  </div>
                  <p className="font-dm text-[12px] leading-relaxed" style={{ color: 'var(--txt-3)' }}>{problem}</p>
                </div>

                {/* Approach */}
                <div className="rounded-xl p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-3.5 h-3.5" style={{ color: accentColor }} />
                    <span className="font-outfit font-bold text-[10px] tracking-widest uppercase" style={{ color: 'var(--txt-4)' }}>Approach</span>
                  </div>
                  <p className="font-dm text-[12px] leading-relaxed" style={{ color: 'var(--txt-3)' }}>{approach}</p>
                </div>

                {/* Outcome + tools */}
                <div className="space-y-3">
                  <div className="rounded-xl p-4" style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)' }}>
                    <div className="flex items-center gap-2 mb-3">
                      <TrendingUp className="w-3.5 h-3.5" style={{ color: accentColor }} />
                      <span className="font-outfit font-bold text-[10px] tracking-widest uppercase" style={{ color: 'var(--txt-4)' }}>Outcome</span>
                    </div>
                    <p className="font-dm text-[12px] leading-relaxed" style={{ color: 'var(--txt-3)' }}>{outcome}</p>
                  </div>
                  <div className="rounded-xl p-3" style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)' }}>
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="w-3 h-3" style={{ color: accentColor }} />
                      <span className="font-outfit font-bold text-[9px] tracking-widest uppercase" style={{ color: 'var(--txt-4)' }}>Tools</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {tools.map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded font-dm text-[10px]"
                          style={{ background: `${accentColor}10`, color: accentColor, border: `1px solid ${accentColor}20` }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
