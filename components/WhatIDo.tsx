'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Search, Shield, Users, ChevronRight } from 'lucide-react'

const services = [
  {
    icon: Search, tag: 'Consulting', color: '#DC2626',
    title: 'Cybersecurity\nConsulting',
    tagline: 'Enterprise-grade security guidance without the enterprise price tag.',
    items: [
      { label: 'Security Assessments',  sub: 'VAPT, Risk analysis, gap reviews' },
      { label: 'SOC Support',           sub: 'SIEM setup, monitoring, playbooks' },
      { label: 'Compliance Advisory',   sub: 'ISO 27001, NIST, GDPR alignment' },
      { label: 'Incident Response',     sub: 'IR planning, tabletop exercises' },
    ],
  },
  {
    icon: Shield, tag: 'Training', color: '#EF4444',
    title: 'Corporate\nTraining',
    tagline: 'Practical cybersecurity training designed for real organizational impact.',
    items: [
      { label: 'Employee Awareness',   sub: 'Phishing, social engineering, policy' },
      { label: 'Corporate Workshops',  sub: 'Customized team training sessions' },
      { label: 'SOC Analyst Training', sub: 'SIEM, threat detection, IR drills' },
      { label: 'Executive Briefings',  sub: 'C-suite cyber risk communication' },
    ],
  },
  {
    icon: Users, tag: 'Mentorship', color: '#B91C1C',
    title: 'Career\nMentorship',
    tagline: 'Structured guidance to help you break into or level up in cybersecurity.',
    items: [
      { label: 'Career Roadmap',       sub: 'Personalized learning pathways' },
      { label: 'Cert Planning',        sub: 'CompTIA, CEH, OSCP strategy' },
      { label: 'Interview Prep',       sub: 'Mock interviews, resume reviews' },
      { label: 'Job Search Strategy',  sub: 'LinkedIn, networking, cold outreach' },
    ],
  },
]

export default function WhatIDo() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg-alt)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-10">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#F97316' }}>
            What I Do
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-4" style={{ color: 'var(--txt)' }}>
            Three Ways I <span style={{background:'linear-gradient(135deg,#F97316,#EAB308)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Help You</span>
          </h2>
          <p className="font-dm text-base max-w-xl leading-relaxed" style={{ color: 'var(--txt-3)' }}>
            Whether you need a security assessment, team training, or career guidance, I deliver practical results grounded in real SOC experience.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, tag, title, tagline, color, items }, i) => (
            <motion.div key={tag}
              initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.12 }}
              className="group relative rounded-2xl p-6 flex flex-col gap-5 overflow-hidden cursor-default"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bdr)',
                boxShadow: 'var(--shd)',
                transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = 'var(--shd-lg)'
                e.currentTarget.style.borderColor = `${color}35`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shd)'
                e.currentTarget.style.borderColor = 'var(--bdr)'
              }}>

              {/* Top bar accent */}
              <div className="absolute top-0 inset-x-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: `${color}10`, border: `1px solid ${color}22` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <span className="font-outfit font-bold text-[11px] tracking-widest uppercase px-2.5 py-1 rounded-full"
                  style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}>
                  {tag}
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-[32px] leading-none tracking-wide whitespace-pre-line mb-2"
                  style={{ color: 'var(--txt)' }}>
                  {title}
                </h3>
                <p className="font-dm text-[13px] leading-relaxed" style={{ color: 'var(--txt-3)' }}>{tagline}</p>
              </div>

              <div className="flex flex-col gap-3 mt-auto">
                {items.map(({ label, sub }) => (
                  <div key={label} className="flex items-start gap-3">
                    <ChevronRight className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color }} />
                    <div>
                      <p className="font-outfit font-semibold text-[13px]" style={{ color: 'var(--txt-2)' }}>{label}</p>
                      <p className="font-dm text-[11px] mt-0.5" style={{ color: 'var(--txt-4)' }}>{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
