'use client'
import { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import Image from 'next/image'
import {
  Download, Calendar, Linkedin, Github, Mail,
  ArrowRight, BadgeCheck, Users, BookOpen, Star,
  Shield, Cpu, Lock,
} from 'lucide-react'

/* ── Typewriter roles ──────────────────────────────────────── */
const ROLES = [
  'Cybersecurity Consultant',
  'Corporate Trainer',
  'SOC Analyst',
  'Security Awareness Speaker',
  'Career Mentor',
]

/* ── Floating credential badges ───────────────────────────── */
const badges = [
  { icon: BadgeCheck, label: 'CEH v13',         sub: 'EC-Council',  color: '#DC2626', delay: 0 },
  { icon: Shield,     label: 'CompTIA SEC+',    sub: 'Certified',   color: '#0EA5E9', delay: 0.2 },
  { icon: Cpu,        label: 'CompTIA CySA+',   sub: 'Certified',   color: '#8B5CF6', delay: 0.4 },
]

/* ── Quick stats ──────────────────────────────────────────── */
const stats = [
  { icon: Users,    n: '500+', label: 'Students Trained' },
  { icon: BookOpen, n: '50+',  label: 'Workshops' },
  { icon: Star,     n: '15+',  label: 'Certifications' },
]

/* ── Typewriter ───────────────────────────────────────────── */
function TypewriterRole() {
  const [idx,    setIdx]    = useState(0)
  const [text,   setText]   = useState('')
  const [erasing, setErasing] = useState(false)

  useEffect(() => {
    const role = ROLES[idx]
    if (!erasing) {
      if (text.length < role.length) {
        const t = setTimeout(() => setText(role.slice(0, text.length + 1)), 60)
        return () => clearTimeout(t)
      }
      const t = setTimeout(() => setErasing(true), 2000)
      return () => clearTimeout(t)
    } else {
      if (text.length > 0) {
        const t = setTimeout(() => setText(text.slice(0, -1)), 30)
        return () => clearTimeout(t)
      }
      setIdx(i => (i + 1) % ROLES.length)
      setErasing(false)
    }
  }, [text, erasing, idx])

  return (
    <span className="text-[#DC2626] font-manrope font-bold">
      {text}
      <span className="inline-block w-0.5 h-5 bg-[#DC2626] ml-0.5 align-middle animate-[blink_1s_step-end_infinite]" />
    </span>
  )
}

/* ── Social link ──────────────────────────────────────────── */
function SocialLink({
  href, icon: Icon, label, color,
}: { href: string; icon: React.ElementType; label: string; color?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      className="group flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200"
      style={{ borderColor: 'var(--bdr-2)', background: 'var(--bg-deep)' }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor  = color ?? '#DC2626'
        e.currentTarget.style.background   = `${color ?? '#DC2626'}10`
        e.currentTarget.style.transform    = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'var(--bdr-2)'
        e.currentTarget.style.background  = 'var(--bg-deep)'
        e.currentTarget.style.transform   = 'translateY(0)'
      }}>
      <Icon className="w-4 h-4 transition-colors" style={{ color: 'var(--txt-3)' }}
        onMouseEnter={(e: React.MouseEvent) => ((e.target as SVGElement).style.color = color ?? '#DC2626')} />
    </a>
  )
}

/* ── Main Hero ────────────────────────────────────────────── */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  /* Subtle parallax on mouse move for the photo */
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x  = useSpring(mx, { stiffness: 80, damping: 20 })
  const y  = useSpring(my, { stiffness: 80, damping: 20 })

  const onMouseMove = (e: React.MouseEvent) => {
    const r = containerRef.current?.getBoundingClientRect()
    if (!r) return
    const cx = (e.clientX - r.left - r.width  / 2) / r.width
    const cy = (e.clientY - r.top  - r.height / 2) / r.height
    mx.set(cx * 10)
    my.set(cy * 8)
  }

  const onMouseLeave = () => { mx.set(0); my.set(0) }

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative min-h-screen flex items-center overflow-hidden pt-[68px]"
      style={{ background: 'var(--bg)', transition: 'background 0.3s ease' }}
    >
      {/* ── Dot grid background ──────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none select-none grid-dots" style={{ opacity: 0.7 }} />

      {/* ── Orange warm glow (top right) ─────────────────── */}
      <div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(220,38,38,0.08) 0%, rgba(239,68,68,0.04) 50%, transparent 75%)',
          filter: 'blur(20px)',
        }}
      />
      {/* ── Soft bottom gradient fade ─────────────────────── */}
      <div className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, var(--bg))' }}
      />

      <div className="relative max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 xl:gap-24 items-center min-h-[calc(100vh-68px)] py-16 lg:py-0">

          {/* ══════════════════ LEFT COLUMN ══════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="flex flex-col gap-6 lg:gap-7"
          >
            {/* Label pill */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="flex items-center gap-2 w-fit">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border font-manrope text-[12px] font-semibold"
                style={{ background: 'rgba(220,38,38,0.07)', borderColor: 'rgba(220,38,38,0.25)', color: '#DC2626' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                Cybersecurity Professional · Bangalore, India
              </div>
            </motion.div>

            {/* Name */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
              <h1 className="font-manrope font-black leading-[1.0] text-[clamp(52px,7vw,88px)] tracking-tight"
                style={{ color: 'var(--txt)' }}>
                Pallavi
              </h1>
            </motion.div>

            {/* Typewriter designation */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }}
              className="flex items-center gap-2 font-manrope text-lg lg:text-xl"
              style={{ color: 'var(--txt-2)' }}>
              <span className="w-5 h-0.5 bg-[#DC2626] flex-shrink-0" />
              <TypewriterRole />
            </motion.div>

            {/* Designation tags */}
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-2">
              {['Cybersecurity Consultant','SOC Analyst','Corporate Trainer'].map(tag => (
                <span key={tag}
                  className="px-3 py-1.5 rounded-lg font-manrope text-[12px] font-semibold"
                  style={{ background: 'var(--bg-deep)', color: 'var(--txt-3)', border: '1px solid var(--bdr)' }}>
                  {tag}
                </span>
              ))}
            </motion.div>

            {/* Description */}
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
              className="font-manrope text-[15px] lg:text-base leading-[1.75] max-w-lg"
              style={{ color: 'var(--txt-3)' }}>
              Helping professionals and organizations strengthen cybersecurity through consulting, hands-on training, SIEM implementation, threat detection, incident response, and career mentorship.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.82 }}
              className="flex flex-wrap gap-3">
              <a
                href="/pallavi-resume.pdf"
                download
                className="btn-red flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-manrope text-sm"
              >
                <Download className="w-4 h-4" />
                Download Resume
              </a>
              <button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline-red flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-manrope text-sm"
              >
                <Calendar className="w-4 h-4" />
                Schedule Consultation
              </button>
            </motion.div>

            {/* Social links */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}
              className="flex items-center gap-2 pt-1">
              <SocialLink href="https://www.linkedin.com/in/pallavisv" icon={Linkedin} label="LinkedIn" color="#0A66C2" />
              <SocialLink href="https://github.com" icon={Github} label="GitHub" color="#171515" />
              <SocialLink href="mailto:pallavisv.sv@gmail.com" icon={Mail} label="Email" color="#DC2626" />
              <div className="ml-3 h-4 w-px" style={{ background: 'var(--bdr-2)' }} />
              <p className="font-manrope text-[12px] ml-1" style={{ color: 'var(--txt-4)' }}>pallavisv.sv@gmail.com</p>
            </motion.div>

            {/* Quick stats row */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}
              className="flex items-center gap-6 pt-3 mt-1 border-t" style={{ borderColor: 'var(--sep)' }}>
              {stats.map(({ icon: Icon, n, label }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.15)' }}>
                    <Icon className="w-3.5 h-3.5 text-[#DC2626]" />
                  </div>
                  <div>
                    <p className="font-manrope font-black text-[15px] leading-none" style={{ color: 'var(--txt)' }}>{n}</p>
                    <p className="font-manrope text-[10px] mt-0.5 leading-none" style={{ color: 'var(--txt-4)' }}>{label}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* ══════════════════ RIGHT COLUMN ══════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.15 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            {/* Background decorative shape */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                animate={{ rotate: [0, 5, -3, 5, 0], scale: [1, 1.02, 1, 1.02, 1] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[380px] h-[380px] lg:w-[460px] lg:h-[460px] rounded-full"
                style={{
                  background: 'radial-gradient(circle at 40% 40%, rgba(220,38,38,0.09) 0%, rgba(239,68,68,0.05) 50%, transparent 75%)',
                  border: '1px solid rgba(220,38,38,0.08)',
                }}
              />
            </div>

            {/* Photo container */}
            <motion.div
              style={{ x, y }}
              className="relative z-10"
            >
              {/* Floating animation wrapper */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Outer decorative ring */}
                <div className="absolute -inset-3 rounded-[28px] border-2 border-dashed opacity-20"
                  style={{ borderColor: '#DC2626' }} />

                {/* Main photo card */}
                <div
                  className="relative overflow-hidden"
                  style={{
                    width: 'clamp(280px, 36vw, 400px)',
                    aspectRatio: '3/4',
                    borderRadius: 24,
                    boxShadow: 'var(--shd-lg)',
                    background: 'var(--bg-alt)',
                  }}
                >
                  <Image
                    src="/pallavi.jpg"
                    alt="Pallavi SV — Cybersecurity Consultant"
                    fill
                    priority
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 280px, (max-width: 1200px) 36vw, 400px"
                  />

                  {/* Subtle gradient overlay at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(255,255,255,0.15), transparent)' }} />

                  {/* Orange accent top bar */}
                  <div className="absolute top-0 inset-x-0 h-1"
                    style={{ background: 'linear-gradient(90deg, #DC2626, #EF4444)' }} />
                </div>

                {/* ── Floating credential cards ─────────────── */}
                {badges.map(({ icon: Icon, label, sub, color, delay }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.9 + delay, duration: 0.4 }}
                    style={{
                      position: 'absolute',
                      ...(i === 0 ? { top: '10%', right: '-20%' }  : {}),
                      ...(i === 1 ? { top: '42%', left: '-22%' }   : {}),
                      ...(i === 2 ? { bottom: '14%', right: '-18%' }: {}),
                    }}
                  >
                    <motion.div
                      animate={{ y: [0, i % 2 === 0 ? -5 : 5, 0] }}
                      transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl cursor-default"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--bdr)',
                        boxShadow: 'var(--shd)',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${color}12`, border: `1.5px solid ${color}28` }}>
                        <Icon className="w-3.5 h-3.5" style={{ color }} />
                      </div>
                      <div>
                        <p className="font-manrope font-bold text-[11px] leading-none" style={{ color: 'var(--txt)' }}>{label}</p>
                        <p className="font-manrope text-[9px] mt-0.5 leading-none" style={{ color: 'var(--txt-4)' }}>{sub}</p>
                      </div>
                    </motion.div>
                  </motion.div>
                ))}

                {/* ── Availability badge ────────────────────── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 }}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-max"
                >
                  <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
                    style={{
                      background: 'var(--bg-card)',
                      border: '1px solid var(--bdr)',
                      boxShadow: 'var(--shd)',
                    }}>
                    <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse flex-shrink-0" />
                    <span className="font-manrope font-semibold text-[12px]" style={{ color: 'var(--txt)' }}>Open for Consulting & Training</span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer"
        onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-manrope text-[10px] tracking-[0.2em] uppercase" style={{ color: 'var(--txt-4)' }}>Scroll</span>
        <div className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5" style={{ borderColor: 'var(--bdr-2)' }}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-1 h-1.5 rounded-full bg-[#DC2626]"
          />
        </div>
      </motion.div>
    </section>
  )
}
