export interface Experience {
  id: string
  company: string
  role: string
  period: string
  duration: string
  location: string
  description: string
  highlights: string[]
  type: 'full-time' | 'internship' | 'consultant'
  current?: boolean
}

export const experiences: Experience[] = [
  {
    id: 'niit',
    company: 'NIIT',
    role: 'Cyber Security Specialist',
    period: 'Oct 2025 – Present',
    duration: '9 months',
    location: 'Bangalore',
    description: 'Delivering cybersecurity training, SOC operations, ethical hacking, and practical skill development for aspiring cybersecurity professionals.',
    highlights: [
      'Delivering hands-on SOC Operations, Ethical Hacking, and SIEM technology training',
      'Training students on real-world attack scenarios and incident response workflows',
      'Conducting labs using Splunk, Wazuh, Kali Linux, Wireshark, Nmap, Burp Suite, and TryHackMe',
      'Mentoring students in cybersecurity career development and certification preparation',
      'Designing cybersecurity learning materials and lab exercises aligned with industry requirements',
      'Providing guidance on ISO 27001, NIST, and cybersecurity risk management',
    ],
    type: 'full-time',
    current: true,
  },
  {
    id: 'bahuleyan',
    company: 'Bahuleyan Ltd',
    role: 'Cyber Security Analyst',
    period: 'May 2025 – Oct 2025',
    duration: '6 months',
    location: 'Bengaluru',
    description: 'SOC operations, threat monitoring, incident analysis, and security event investigation within enterprise environments.',
    highlights: [
      'Monitored and analyzed security events using SIEM technologies to identify threats',
      'Led incident detection, investigation, escalation, and response processes',
      'Performed vulnerability assessments and supported remediation efforts',
      'Supported compliance with ISO 27001, NIST, and GDPR standards',
      'Conducted log analysis, threat analysis, and security reporting',
    ],
    type: 'full-time',
  },
  {
    id: 'digived',
    company: 'Digived Academy',
    role: 'Cybersecurity Consultant & Trainer',
    period: 'Jan 2025 – Oct 2025',
    duration: '10 months',
    location: 'Bengaluru',
    description: 'Delivered hands-on cybersecurity training, awareness programs, and security consulting for students and organizations.',
    highlights: [
      'Delivered practical training on Ethical Hacking, SOC Operations, and SIEM technologies',
      'Designed hands-on lab environments with TryHackMe-based exercises',
      'Conducted security awareness workshops on phishing, social engineering, and password security',
      'Performed vulnerability assessments and security reviews',
      'Mentored cybersecurity professionals through practical demonstrations',
    ],
    type: 'consultant',
  },
  {
    id: 'texial',
    company: 'Texial',
    role: 'Cyber Security Consultant',
    period: 'Nov 2023 – Dec 2024',
    duration: '1 year 2 months',
    location: 'Bengaluru',
    description: 'Cybersecurity operations, security assessments, risk management, and consulting engagements.',
    highlights: [
      'Conducted vulnerability assessments across network and web application environments',
      'Identified security gaps, analyzed risks, and recommended remediation strategies',
      'Worked with SIEM-related processes to improve threat visibility',
      'Assisted organizations in aligning with industry compliance standards',
      'Collaborated with teams to strengthen organizational security posture',
    ],
    type: 'consultant',
  },
  {
    id: 'texial-intern',
    company: 'Texial',
    role: 'Cyber Security Analyst (Intern)',
    period: 'May 2023 – Oct 2023',
    duration: '6 months',
    location: 'Bengaluru',
    description: 'SOC operations, SIEM monitoring, cybersecurity analysis, and threat detection.',
    highlights: [
      'Monitored security alerts and analyzed logs to identify incidents',
      'Gained hands-on exposure to SIEM technologies',
      'Supported vulnerability assessment and cybersecurity reporting',
      'Collaborated with security teams on incident response',
    ],
    type: 'internship',
  },
  {
    id: 'hal',
    company: 'Hindustan Aeronautics Limited (HAL)',
    role: 'Network Engineer (Intern)',
    period: 'Aug 2023 – Oct 2023',
    duration: '3 months',
    location: 'Bengaluru',
    description: 'Networking fundamentals, infrastructure support, and network security within enterprise environments.',
    highlights: [
      'Assisted in network monitoring, troubleshooting, and infrastructure support',
      'Worked with IP addressing, routing, and connectivity troubleshooting',
      'Gained exposure to enterprise networking and cybersecurity best practices',
    ],
    type: 'internship',
  },
]
