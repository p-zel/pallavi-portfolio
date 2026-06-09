import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pallavi SV | Cybersecurity Consultant & Corporate Trainer',
  description: 'Pallavi SV — Cybersecurity Consultant, Corporate Trainer, and SOC Analyst based in Bangalore.',
  keywords: ['Pallavi SV','Cybersecurity Trainer','SOC Analyst','Security Consultant','Corporate Training','SIEM','Splunk','CEH','CompTIA Security+','Bangalore'],
  authors: [{ name: 'Pallavi SV' }],
  openGraph: {
    type: 'website',
    title: 'Pallavi SV | Cybersecurity Consultant & Corporate Trainer',
    description: 'Helping professionals and organizations master cybersecurity through hands-on training and consulting.',
    images: [{ url: '/pallavi.jpg', width: 400, height: 500, alt: 'Pallavi SV' }],
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&family=Bebas+Neue&family=Outfit:wght@300;400;500;600;700;800;900&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
        {/* Prevent flash of wrong theme on load */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            var t = localStorage.getItem('psv-theme') || 'light';
            document.documentElement.setAttribute('data-theme', t);
          } catch(e) {}
        ` }} />
      </head>
      <body style={{ background: 'var(--bg)', color: 'var(--txt)' }} className="antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
