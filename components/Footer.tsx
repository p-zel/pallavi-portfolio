'use client'
import { Shield, Heart, Linkedin, Mail, MessageCircle, ArrowUp, ExternalLink } from 'lucide-react'
import { profile } from '@/data/profile'

const nav = [
  { label: 'Services',       href: '#services' },
  { label: 'Expertise',      href: '#roadmap' },
  { label: 'Projects',       href: '#projects' },
  { label: 'Training',       href: '#training' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Why Me',         href: '#why' },
  { label: 'Contact',        href: '#contact' },
]

const socials = [
  { icon: Linkedin,      href: profile.linkedin,          label: 'LinkedIn',  color: '#0A66C2' },
  { icon: Mail,          href: `mailto:${profile.email}`, label: 'Email',     color: '#DC2626' },
  { icon: MessageCircle, href: profile.whatsapp,          label: 'WhatsApp',  color: '#22C55E' },
]

export default function Footer() {
  return (
    <footer className="relative border-t"
      style={{ background: '#0A0C12', borderColor: 'rgba(220,38,38,0.12)' }}>
      <div className="absolute top-0 inset-x-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(220,38,38,0.3), rgba(239,68,68,0.2), transparent)' }} />

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-[1.5fr_1fr_1fr] gap-10 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #DC2626, #EF4444)' }}>
                <Shield className="w-4 h-4 text-white" />
              </div>
              <span className="font-manrope font-black text-[16px] tracking-tight">
                <span className="text-white">PALLAVI</span>
                <span style={{ color: '#FFFFFF' }}>.SV</span>
              </span>
            </div>
            <p className="font-dm text-sm leading-relaxed max-w-xs mb-5" style={{ color: '#475569' }}>
              Cybersecurity Consultant. Corporate Trainer. SOC Professional. Bangalore, India.
            </p>
            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#475569' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}45`; e.currentTarget.style.color = color }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#475569' }}>
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-outfit font-bold text-[10px] tracking-[0.2em] uppercase mb-4" style={{ color: '#334155' }}>Navigation</p>
            {nav.map(({ label, href }) => (
              <button key={href} onClick={() => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })}
                className="block font-dm text-[13px] transition-colors w-full text-left mb-2"
                style={{ color: '#475569' }}
                onMouseEnter={e => ((e.target as HTMLButtonElement).style.color = '#EF4444')}
                onMouseLeave={e => ((e.target as HTMLButtonElement).style.color = '#475569')}>
                {label}
              </button>
            ))}
          </div>

          <div>
            <p className="font-outfit font-bold text-[10px] tracking-[0.2em] uppercase mb-4" style={{ color: '#334155' }}>Services</p>
            {['Cybersecurity Consulting','Corporate Training','SOC Analyst Training','Security Awareness','Career Mentorship','Incident Response'].map(s => (
              <p key={s} className="font-dm text-[13px] mb-2" style={{ color: '#475569' }}>{s}</p>
            ))}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <p className="font-dm text-[12px] flex items-center gap-1.5" style={{ color: '#334155' }}>
            &copy; {new Date().getFullYear()} Pallavi SV. Built with
            <Heart className="w-2.5 h-2.5" style={{ color: '#DC2626' }} />
            for cybersecurity.
          </p>
          <div className="flex items-center gap-3">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-outfit text-[11px] transition-colors" style={{ color: '#475569' }}
              onMouseEnter={e => ((e.target as HTMLAnchorElement).style.color = '#EF4444')}
              onMouseLeave={e => ((e.target as HTMLAnchorElement).style.color = '#475569')}>
              <ExternalLink className="w-3 h-3" /> LinkedIn
            </a>
            <span style={{ color: '#334155' }}>·</span>
            <span className="font-dm text-[11px]" style={{ color: '#334155' }}>Bangalore, India</span>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-8 h-8 rounded-lg flex items-center justify-center ml-2 transition-all"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', color: '#475569' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(220,38,38,0.4)'; e.currentTarget.style.color = '#DC2626' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = '#475569' }}>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
