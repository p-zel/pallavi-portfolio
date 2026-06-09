'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, Menu, X, Calendar } from 'lucide-react'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Services',       href: '#services' },
  { label: 'Expertise',      href: '#roadmap' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Training',       href: '#training' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact',        href: '#contact' },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 inset-x-0 z-50 h-[68px] flex items-center transition-all duration-300"
        style={{
          background: scrolled ? 'var(--bg)' : 'var(--bg)',
          borderBottom: scrolled ? '1px solid var(--sep)' : '1px solid transparent',
          boxShadow: scrolled ? 'var(--shd-sm)' : 'none',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between gap-4">
          {/* Logo */}
          <button onClick={() => go('#hero')} className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #DC2626, #EF4444)' }}>
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-manrope font-extrabold text-[15px] tracking-tight" style={{ color: 'var(--txt)' }}>
              PALLAVI<span style={{ color: '#FFFFFF' }}>.SV</span>
            </span>
          </button>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {links.map(link => (
              <button key={link.href} onClick={() => go(link.href)}
                className="px-3.5 py-2 font-manrope text-[13px] font-medium rounded-lg transition-all duration-200"
                style={{ color: 'var(--txt-3)' }}
                onMouseEnter={e => { (e.target as HTMLButtonElement).style.color = 'var(--txt)'; (e.target as HTMLButtonElement).style.background = 'var(--bg-deep)' }}
                onMouseLeave={e => { (e.target as HTMLButtonElement).style.color = 'var(--txt-3)'; (e.target as HTMLButtonElement).style.background = 'transparent' }}>
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right side: toggle + CTA */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <ThemeToggle />
            <button onClick={() => go('#contact')}
              className="btn-red flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-[13px]">
              <Calendar className="w-3.5 h-3.5" />
              Schedule Call
            </button>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button style={{ color: 'var(--txt-3)' }} onClick={() => setOpen(!open)}>
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
            className="fixed inset-0 z-40 lg:hidden pt-[68px] px-6"
            style={{ background: 'var(--bg)', backdropFilter: 'blur(24px)' }}>
            <div className="flex flex-col gap-1 py-6">
              {links.map((link, i) => (
                <motion.button key={link.href}
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  onClick={() => go(link.href)}
                  className="text-left py-3.5 px-4 font-manrope font-semibold text-xl transition-colors"
                  style={{ color: 'var(--txt-3)', borderBottom: '1px solid var(--sep)' }}>
                  {link.label}
                </motion.button>
              ))}
              <button onClick={() => go('#contact')}
                className="btn-red mt-4 py-3.5 rounded-xl font-manrope font-bold text-base flex items-center justify-center gap-2">
                <Calendar className="w-4 h-4" />
                Schedule Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
