'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'

export default function ThemeToggle() {
  const [isDark,   setIsDark]   = useState(false)
  const [mounted,  setMounted]  = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('psv-theme') || 'light'
    setIsDark(saved === 'dark')
  }, [])

  const toggle = () => {
    const next = isDark ? 'light' : 'dark'

    // Start smooth transition
    document.documentElement.classList.add('theme-transit')
    setTimeout(() => document.documentElement.classList.remove('theme-transit'), 350)

    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('psv-theme', next)
    setIsDark(!isDark)
  }

  /* Prevent hydration mismatch */
  if (!mounted) return <div className="w-[58px] h-7 rounded-full" style={{ background: 'var(--bg-deep)' }} />

  return (
    <motion.button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      whileTap={{ scale: 0.93 }}
      title={isDark ? 'Day theme' : 'Night theme'}
      className="relative flex-shrink-0 rounded-full p-[3px] cursor-pointer"
      style={{
        width: 58,
        height: 30,
        background: isDark
          ? 'linear-gradient(135deg, #1A1D29, #0F1117)'
          : 'linear-gradient(135deg, #FEF2F2, #F8FAFC)',
        border: isDark
          ? '1.5px solid rgba(220,38,38,0.3)'
          : '1.5px solid rgba(0,0,0,0.1)',
        boxShadow: isDark
          ? '0 0 12px rgba(220,38,38,0.15), inset 0 1px 0 rgba(255,255,255,0.04)'
          : '0 2px 8px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.8)',
      }}
    >
      {/* Track icons */}
      <span className="absolute left-1.5 top-1/2 -translate-y-1/2 pointer-events-none">
        <Sun className="w-3 h-3" style={{ color: isDark ? '#475569' : '#DC2626', transition: 'color 0.2s' }} />
      </span>
      <span className="absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none">
        <Moon className="w-3 h-3" style={{ color: isDark ? '#DC2626' : '#94A3B8', transition: 'color 0.2s' }} />
      </span>

      {/* Sliding knob */}
      <motion.div
        animate={{ x: isDark ? 28 : 0 }}
        transition={{ type: 'spring', stiffness: 600, damping: 32 }}
        className="relative z-10 w-6 h-6 rounded-full flex items-center justify-center"
        style={{
          background: 'linear-gradient(135deg, #DC2626, #EF4444)',
          boxShadow: '0 2px 8px rgba(220,38,38,0.45)',
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={isDark ? 'moon' : 'sun'}
            initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0, rotate: 90 }}
            transition={{ duration: 0.18 }}>
            {isDark
              ? <Moon className="w-3 h-3 text-white" />
              : <Sun  className="w-3 h-3 text-white" />
            }
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.button>
  )
}
