'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Shield, Eye, Search, Zap, Cloud, BookOpen, Briefcase, CheckCircle } from 'lucide-react'

const steps = [
  { icon: Shield,    title: 'Foundation Security', desc: 'Network fundamentals, cryptography, security principles, CIA triad, common threat vectors.', skills: ['CompTIA A+','Network+','Security Basics','Threat Awareness'], color: '#DC2626', year: '2021' },
  { icon: Eye,       title: 'SOC Operations',      desc: 'Security event monitoring, alert triage, SIEM deployment with Splunk and Wazuh, log analysis.', skills: ['Splunk','Wazuh','Log Analysis','Alert Triage'], color: '#F97316', year: '2022' },
  { icon: Search,    title: 'Threat Hunting',       desc: 'Proactive threat detection, IOC analysis, behavioral analytics, threat intelligence frameworks.', skills: ['MITRE ATT&CK','IOC Analysis','Threat Intel','Behavioral Analytics'], color: '#EAB308', year: '2022' },
  { icon: Zap,       title: 'Incident Response',    desc: 'IR planning, containment strategies, forensic investigation, post-incident reporting.', skills: ['IR Playbooks','Digital Forensics','DFIR','Root Cause Analysis'], color: '#8B5CF6', year: '2023' },
  { icon: Cloud,     title: 'Cloud Security',       desc: 'Cloud security posture, IAM best practices, cloud-native SIEM integration, compliance.', skills: ['Cloud IAM','CSPM','Cloud SIEM','Compliance Frameworks'], color: '#06B6D4', year: '2023' },
  { icon: BookOpen,  title: 'Security Training',    desc: 'Curriculum design, hands-on lab creation, corporate workshops, student mentorship programs.', skills: ['Curriculum Design','Lab Environments','Corporate Training','Mentorship'], color: '#22C55E', year: '2024' },
  { icon: Briefcase, title: 'Consulting',           desc: 'End-to-end security consulting, VAPT engagements, ISO 27001 support, executive security advisory.', skills: ['VAPT','ISO 27001','Risk Management','Executive Advisory'], color: '#DC2626', year: '2025' },
]

export default function ExpertiseRoadmap() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="roadmap" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg-alt)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#22C55E' }}>
            Expertise Roadmap
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-4" style={{ color: 'var(--txt)' }}>
            The <span style={{background:'linear-gradient(135deg,#22C55E,#06B6D4)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Journey</span>
          </h2>
          <p className="font-dm text-base max-w-xl mx-auto leading-relaxed" style={{ color: 'var(--txt-3)' }}>
            A career built step by step — from security fundamentals to consulting. Click any node to expand.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center spine */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px -translate-x-px"
            style={{ background: 'linear-gradient(180deg, #DC2626, #EF4444, #B91C1C, transparent)' }} />

          <div className="space-y-6">
            {steps.map(({ icon: Icon, title, desc, skills, color, year }, i) => {
              const isLeft = i % 2 === 0
              const isActive = active === i

              return (
                <motion.div key={title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className={`relative flex items-start gap-6 lg:gap-0 ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>

                  {/* Card */}
                  <div className={`ml-12 lg:ml-0 lg:w-[calc(50%-2.5rem)] ${isLeft ? 'lg:mr-auto lg:pr-8' : 'lg:ml-auto lg:pl-8'}`}>
                    <button
                      onClick={() => setActive(isActive ? null : i)}
                      className="w-full text-left rounded-2xl p-5 transition-all duration-300"
                      style={{
                        background: isActive ? `${color}08` : 'var(--bg-card)',
                        border: `1px solid ${isActive ? `${color}30` : 'var(--bdr)'}`,
                        boxShadow: isActive ? `0 8px 32px ${color}12` : 'var(--shd-sm)',
                      }}>
                      {/* Hover top line */}
                      <div className="mb-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                            style={{ background: `${color}12`, border: `1px solid ${color}22` }}>
                            <Icon className="w-4 h-4" style={{ color }} />
                          </div>
                          <div>
                            <p className="font-outfit font-bold text-[10px] tracking-widest uppercase" style={{ color }}>
                              {year}
                            </p>
                            <h3 className="font-bebas text-xl leading-none tracking-wide" style={{ color: 'var(--txt)' }}>
                              {title}
                            </h3>
                          </div>
                        </div>
                        <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color }} />
                      </div>

                      <p className="font-dm text-xs leading-relaxed mb-3" style={{ color: 'var(--txt-3)' }}>{desc}</p>

                      <motion.div
                        initial={false}
                        animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden">
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--sep)' }}>
                          {skills.map(s => (
                            <span key={s} className="px-2 py-1 rounded-md font-outfit text-[10px] font-bold"
                              style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}>
                              {s}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </button>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 top-5 -translate-x-1/2 z-10">
                    <motion.div initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: i * 0.1 + 0.2 }}
                      className="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: color, background: 'var(--bg)', boxShadow: `0 0 0 3px ${color}18` }}>
                      <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                    </motion.div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
