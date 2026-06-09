'use client'
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Monitor, Shield, Users, BookOpen, Terminal, Megaphone, ArrowRight } from 'lucide-react'

const programs = [
  { icon: Monitor,   title: 'SOC Analyst Training',          level: 'Intermediate', duration: '8 Weeks', students: '120+', color: '#DC2626',
    outcomes: ['Splunk & Wazuh proficiency','Alert triage & threat detection','IR workflows & playbooks','Placement guidance'], },
  { icon: Shield,    title: 'Cybersecurity Fundamentals',    level: 'Beginner',     duration: '4 Weeks', students: '200+', color: '#EF4444',
    outcomes: ['Security concepts & principles','Network & endpoint security','Threat awareness','CompTIA exam ready'], },
  { icon: Megaphone, title: 'Security Awareness Training',   level: 'All Levels',   duration: '1–2 Days',students: '300+', color: '#B91C1C',
    outcomes: ['Phishing & social engineering','Password & access security','Incident reporting process','Policy compliance'], },
  { icon: Users,     title: 'Career Mentorship Program',     level: 'All Levels',   duration: 'Ongoing', students: '80+',  color: '#DC2626',
    outcomes: ['Personalized roadmap','Certification strategy','Resume & interview prep','Community access'], },
  { icon: Terminal,  title: 'Ethical Hacking & VAPT',        level: 'Intermediate', duration: '6 Weeks', students: '60+',  color: '#EF4444',
    outcomes: ['Kali Linux & tools','Web app penetration testing','Report writing','CEH exam prep'], },
  { icon: BookOpen,  title: 'CompTIA Security+ Bootcamp',    level: 'Beginner+',    duration: '3 Weeks', students: '150+', color: '#B91C1C',
    outcomes: ['Full SY0-701 coverage','Practice labs & exams','Exam strategy tips','Pass guarantee'], },
]

export default function TrainingPrograms() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="training" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg-alt)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          className="mb-10">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#F97316' }}>
            Training Programs
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-4" style={{ color: 'var(--txt)' }}>
            Programs <span style={{background:'linear-gradient(135deg,#F97316,#EAB308)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>That Get Results</span>
          </h2>
          <p className="font-dm text-base max-w-xl leading-relaxed" style={{ color: 'var(--txt-3)' }}>
            Hands-on, outcome-focused programs designed for students, professionals, and corporate teams.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {programs.map(({ icon: Icon, title, level, duration, students, color, outcomes }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.09 }}
              className="group relative rounded-2xl overflow-hidden flex flex-col transition-all duration-300"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--bdr)',
                boxShadow: 'var(--shd-sm)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${color}32`
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = `0 16px 40px ${color}12`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--bdr)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'var(--shd-sm)'
              }}>

              <div className="h-0.5" style={{ background: `linear-gradient(90deg, ${color}, ${color}50)` }} />

              <div className="p-5 flex-1 flex flex-col gap-4">
                <div className="flex items-start justify-between">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}10`, border: `1px solid ${color}22` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <span className="font-outfit font-bold text-[9px] tracking-widest uppercase px-2 py-1 rounded-full"
                    style={{ background: `${color}10`, color, border: `1px solid ${color}20` }}>
                    {level}
                  </span>
                </div>

                <div>
                  <h3 className="font-bebas text-[22px] leading-tight tracking-wide mb-1" style={{ color: 'var(--txt)' }}>{title}</h3>
                  <div className="flex items-center gap-3">
                    <span className="font-dm text-[11px]" style={{ color: 'var(--txt-4)' }}>⏱ {duration}</span>
                    <span className="font-dm text-[11px]" style={{ color: 'var(--txt-4)' }}>👥 {students} enrolled</span>
                  </div>
                </div>

                <div className="space-y-1.5 mt-auto">
                  {outcomes.map(o => (
                    <div key={o} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: color }} />
                      <span className="font-dm text-[12px]" style={{ color: 'var(--txt-3)' }}>{o}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-auto w-full py-2.5 rounded-xl font-outfit font-bold text-[12px] tracking-wide flex items-center justify-center gap-2 transition-all duration-200"
                  style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}
                  onMouseEnter={e => {
                    const el = e.currentTarget
                    el.style.background = color
                    el.style.color = 'white'
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget
                    el.style.background = `${color}10`
                    el.style.color = color
                  }}>
                  Enroll Now <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
