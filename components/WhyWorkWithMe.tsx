'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Cpu, BookOpen, Rocket, Users, Quote } from 'lucide-react'

const items = [
  {
    id: 'soc', icon: Cpu, color: '#DC2626',
    title: 'Real SOC\nExperience',
    desc: 'Everything I teach comes from actual SOC operations, live incident response, and hands-on SIEM work — not textbooks.',
    large: true,
    cls: 'lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-3',
  },
  {
    id: 'labs', icon: BookOpen, color: '#F97316',
    title: 'Lab-First\nTeaching',
    desc: 'Every session includes hands-on labs using Splunk, Wazuh, Kali Linux, and TryHackMe.',
    large: false,
    cls: 'lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-2',
  },
  {
    id: 'results', icon: Rocket, color: '#EAB308',
    title: 'Placement-\nFocused',
    desc: 'Career guidance, resume building, and mock interviews included with every training program.',
    large: false,
    cls: 'lg:col-start-3 lg:col-end-4 lg:row-start-2 lg:row-end-3',
  },
  {
    id: 'comm', icon: Users, color: '#22C55E',
    title: 'Community\nMentor',
    desc: 'Students get access to peer networks, alumni groups, and ongoing career support after completing any program.',
    large: false,
    cls: 'lg:col-start-1 lg:col-end-4 lg:row-start-3 lg:row-end-4',
  },
]

export default function WhyWorkWithMe() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="why" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }}>
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg,transparent,rgba(220,38,38,0.25),rgba(249,115,22,0.2),transparent)' }} />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-10">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-2"
            style={{ color: '#F97316' }}>Why Work With Me</p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
            <h2 className="font-bebas text-[clamp(36px,4.5vw,58px)] leading-none tracking-wide" style={{ color: 'var(--txt)' }}>
              What Makes This{' '}
              <span style={{ background: 'linear-gradient(135deg,#DC2626,#F97316,#EAB308)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Different
              </span>
            </h2>
            <p className="font-dm text-sm max-w-md leading-relaxed" style={{ color: 'var(--txt-3)' }}>
              Real experience. Practical labs. Career outcomes. Not just theory.
            </p>
          </div>
        </motion.div>

        {/* 4-item bento grid */}
        <div className="grid lg:grid-cols-3 lg:grid-rows-3 gap-4 auto-rows-[180px] lg:auto-rows-[160px]">
          {items.map(({ id, icon: Icon, title, desc, large, color, cls }, i) => (
            <motion.div key={id}
              initial={{ opacity: 0, scale: 0.95 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: i * 0.09 }}
              className={`group relative p-5 rounded-2xl flex flex-col cursor-default transition-all duration-300 ${cls}`}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bdr)',
                boxShadow: 'var(--shd-sm)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${color}38`
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = `0 12px 36px ${color}14`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--bdr)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shd-sm)'
              }}>
              {/* Top glow line */}
              <div className="absolute top-0 inset-x-0 h-px opacity-0 group-hover:opacity-100 transition-opacity rounded-t-2xl"
                style={{ background: `linear-gradient(90deg,transparent,${color},transparent)` }} />

              <div className="relative flex flex-col h-full gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
                  <Icon className="w-4.5 h-4.5" style={{ color }} />
                </div>

                <div className="flex-1">
                  <h3 className={`font-bebas leading-none tracking-wide whitespace-pre-line mb-2 ${large ? 'text-[clamp(26px,2.5vw,40px)]' : 'text-[22px]'}`}
                    style={{ color: 'var(--txt)' }}>
                    {title}
                  </h3>
                  <p className={`font-dm leading-relaxed ${large ? 'text-[14px]' : 'text-[12px]'}`} style={{ color: 'var(--txt-3)' }}>
                    {desc}
                  </p>
                </div>

                {/* Large card: embedded stats */}
                {large && (
                  <div className="mt-auto pt-3" style={{ borderTop: '1px solid var(--sep)' }}>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { n: '500+', l: 'Students',   c: '#DC2626' },
                        { n: '50+',  l: 'Workshops',  c: '#F97316' },
                        { n: '98%',  l: 'Satisfaction', c: '#EAB308' },
                      ].map(({ n, l, c }) => (
                        <div key={l} className="text-center py-2.5 rounded-xl"
                          style={{ background: `${c}08`, border: `1px solid ${c}18` }}>
                          <p className="font-bebas text-xl" style={{ color: c }}>{n}</p>
                          <p className="font-dm text-[9px] uppercase tracking-wider mt-0.5" style={{ color: 'var(--txt-4)' }}>{l}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Community card: full-width horizontal layout */}
                {id === 'comm' && (
                  <div className="hidden lg:flex items-center gap-4 mt-auto pt-3" style={{ borderTop: '1px solid var(--sep)' }}>
                    {['Peer Network Access', 'Alumni Group', 'Career Support', 'Job Referrals'].map(tag => (
                      <span key={tag} className="px-2.5 py-1 rounded-full font-outfit font-semibold text-[10px]"
                        style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote bar */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45 }}
          className="mt-4 p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center gap-4"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--bdr-acc)', boxShadow: 'var(--shd-sm)' }}>
          <Quote className="w-7 h-7 flex-shrink-0 opacity-30" style={{ color: 'var(--accent)' }} />
          <p className="font-manrope text-sm lg:text-base italic leading-relaxed" style={{ color: 'var(--txt-2)' }}>
            &ldquo;My goal is not to teach you cybersecurity. My goal is to make you a cybersecurity professional who is{' '}
            <span style={{ color: '#DC2626', fontStyle: 'normal', fontWeight: 700 }}>ready on day one.</span>&rdquo;
          </p>
          <div className="sm:ml-auto flex-shrink-0 text-right">
            <p className="font-manrope font-bold text-sm" style={{ color: '#F97316' }}>Pallavi SV</p>
            <p className="font-dm text-xs" style={{ color: 'var(--txt-4)' }}>Cybersecurity Trainer & Consultant</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
