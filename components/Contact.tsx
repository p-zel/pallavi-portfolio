'use client'
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, MapPin, Linkedin, Send, CheckCircle, Calendar, ArrowRight, Clock, Users } from 'lucide-react'
import { profile } from '@/data/profile'

const quickLinks = [
  { icon: Mail,          label: 'Email',    value: profile.email,                    href: `mailto:${profile.email}`,  color: '#DC2626' },
  { icon: Linkedin,      label: 'LinkedIn', value: 'linkedin.com/in/pallavisv',      href: profile.linkedin,           color: '#0A66C2' },
  { icon: MapPin,        label: 'Location', value: 'Bangalore, India',               href: '#',                        color: '#B91C1C' },
]

const types = ['Corporate Training','Security Consulting','Career Mentorship','SOC Training','Security Awareness','Other']

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', type: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <section id="contact" ref={ref} className="relative py-16 grid-dots section-sep"
      style={{ background: 'var(--bg-alt)', transition: 'background 0.3s ease' }}>

      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} className="mb-10">
          <p className="font-outfit font-semibold text-xs tracking-[0.2em] uppercase mb-3" style={{ color: '#DC2626' }}>
            Get In Touch
          </p>
          <h2 className="font-bebas text-[clamp(40px,5vw,64px)] leading-none tracking-wide mb-3" style={{ color: 'var(--txt)' }}>
            Let&apos;s Build Something <span style={{background:'linear-gradient(135deg,#DC2626,#F97316)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Together</span>
          </h2>
          <p className="font-dm text-base max-w-lg leading-relaxed" style={{ color: 'var(--txt-3)' }}>
            Whether you need a security assessment, team training, or career mentorship, let&apos;s start the conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }} className="lg:col-span-2 flex flex-col gap-4">

            {/* Availability */}
            <div className="p-5 rounded-2xl" style={{ background: 'rgba(34,197,94,0.07)', border: '1px solid rgba(34,197,94,0.2)' }}>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                <span className="font-outfit font-bold text-sm" style={{ color: '#22C55E' }}>Currently Available</span>
              </div>
              {[[Calendar,'Training Engagements'],[Clock,'Consulting Projects'],[Users,'Mentorship Slots']].map(([Icon, label]) => (
                <div key={label as string} className="flex items-center gap-2 mb-1.5">
                  <span className="w-1 h-1 rounded-full bg-[#22C55E] flex-shrink-0" />
                  <span className="font-dm text-[13px]" style={{ color: 'var(--txt-3)' }}>{label as string}</span>
                </div>
              ))}
            </div>

            {/* Links */}
            {quickLinks.map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.a key={label} href={href}
                target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 + i * 0.07 }}
                className="group flex items-center gap-3.5 p-3.5 rounded-xl transition-all duration-200"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--bdr)', boxShadow: 'var(--shd-sm)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}35`; e.currentTarget.style.background = `${color}05` }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--bdr)'; e.currentTarget.style.background = 'var(--bg-card)' }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: `${color}10`, border: `1px solid ${color}22` }}>
                  <Icon className="w-4 h-4" style={{ color }} />
                </div>
                <div>
                  <p className="font-outfit text-[10px] uppercase tracking-widest" style={{ color: 'var(--txt-4)' }}>{label}</p>
                  <p className="font-dm text-[13px] group-hover:text-current transition-colors" style={{ color: 'var(--txt-2)' }}>{value}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 ml-auto" style={{ color: 'var(--txt-4)' }} />
              </motion.a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div initial={{ opacity: 0, x: 28 }} animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }} className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--bdr)', boxShadow: 'var(--shd-lg)' }}>
              <div className="h-[3px]" style={{ background: 'linear-gradient(90deg, #DC2626, #EF4444, #B91C1C)' }} />

              <div className="p-7">
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-16 gap-5 text-center">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: 'rgba(34,197,94,0.1)', border: '2px solid rgba(34,197,94,0.3)' }}>
                      <CheckCircle className="w-8 h-8 text-[#22C55E]" />
                    </div>
                    <h3 className="font-bebas text-3xl tracking-wide" style={{ color: 'var(--txt)' }}>Message Sent!</h3>
                    <p className="font-dm text-sm" style={{ color: 'var(--txt-3)' }}>I&apos;ll get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <h3 className="font-bebas text-2xl tracking-wide mb-1" style={{ color: 'var(--txt)' }}>Start a Conversation</h3>
                      <p className="font-dm text-sm" style={{ color: 'var(--txt-3)' }}>Tell me about your project or training need.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 pt-1">
                      {[['name','Full Name','Your name'],['email','Email Address','your@email.com']].map(([f,l,p]) => (
                        <div key={f}>
                          <label className="font-outfit text-[10px] tracking-[0.15em] uppercase block mb-2" style={{ color: 'var(--txt-4)' }}>{l} *</label>
                          <input type={f === 'email' ? 'email' : 'text'} required placeholder={p}
                            value={form[f as keyof typeof form]}
                            onChange={e => setForm(prev => ({ ...prev, [f]: e.target.value }))}
                            className="w-full px-4 py-3 rounded-xl font-dm text-[13px] focus:outline-none"
                            style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)', color: 'var(--txt)' }}
                            onFocus={e => (e.target.style.borderColor = 'var(--accent-bd)')}
                            onBlur={e => (e.target.style.borderColor = 'var(--bdr)')} />
                        </div>
                      ))}
                    </div>

                    <div>
                      <label className="font-outfit text-[10px] tracking-[0.15em] uppercase block mb-2" style={{ color: 'var(--txt-4)' }}>Company</label>
                      <input type="text" placeholder="Your company or institution"
                        value={form.company} onChange={e => setForm(p => ({ ...p, company: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl font-dm text-[13px] focus:outline-none"
                        style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)', color: 'var(--txt)' }}
                        onFocus={e => (e.target.style.borderColor = 'var(--accent-bd)')}
                        onBlur={e => (e.target.style.borderColor = 'var(--bdr)')} />
                    </div>

                    <div>
                      <label className="font-outfit text-[10px] tracking-[0.15em] uppercase block mb-2" style={{ color: 'var(--txt-4)' }}>Engagement Type *</label>
                      <div className="flex flex-wrap gap-2">
                        {types.map(type => (
                          <button key={type} type="button" onClick={() => setForm(p => ({ ...p, type }))}
                            className="px-3 py-1.5 rounded-lg font-outfit font-semibold text-[11px] tracking-wide transition-all duration-150"
                            style={form.type === type
                              ? { background: 'var(--accent)', color: 'white', border: '1px solid transparent' }
                              : { background: 'var(--bg-deep)', border: '1px solid var(--bdr)', color: 'var(--txt-3)' }}>
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="font-outfit text-[10px] tracking-[0.15em] uppercase block mb-2" style={{ color: 'var(--txt-4)' }}>Message *</label>
                      <textarea required rows={4} placeholder="Briefly describe your needs..."
                        value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                        className="w-full px-4 py-3 rounded-xl font-dm text-[13px] focus:outline-none resize-none"
                        style={{ background: 'var(--bg-deep)', border: '1px solid var(--bdr)', color: 'var(--txt)' }}
                        onFocus={e => (e.target.style.borderColor = 'var(--accent-bd)')}
                        onBlur={e => (e.target.style.borderColor = 'var(--bdr)')} />
                    </div>

                    <button type="submit" className="btn-red w-full py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm">
                      <Send className="w-4 h-4" /> Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
