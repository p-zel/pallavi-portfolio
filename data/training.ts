export interface TrainingProgram {
  id: string
  title: string
  category: string
  description: string
  topics: string[]
  icon: string
  color: string
  audience: string
}

export const trainingPrograms: TrainingProgram[] = [
  {
    id: 'corporate',
    title: 'Corporate Cybersecurity Training',
    category: 'Corporate',
    description: 'Tailored cybersecurity awareness and security operations training for enterprise teams and organizations.',
    topics: ['Security Awareness', 'Phishing Defense', 'Incident Response', 'Compliance Training', 'Risk Management'],
    icon: 'Building2',
    color: '#00D9FF',
    audience: 'Corporate Teams & Organizations',
  },
  {
    id: 'mentorship',
    title: 'Student Mentorship',
    category: 'Mentorship',
    description: 'One-on-one and group mentorship for students entering the cybersecurity field with career guidance.',
    topics: ['Career Roadmap', 'Certification Guidance', 'Resume Building', 'Interview Prep', 'Portfolio Projects'],
    icon: 'Users',
    color: '#7C3AED',
    audience: 'Students & Fresh Graduates',
  },
  {
    id: 'awareness',
    title: 'Security Awareness Programs',
    category: 'Awareness',
    description: 'Interactive security awareness sessions covering social engineering, phishing, and secure digital practices.',
    topics: ['Phishing Recognition', 'Password Security', 'Social Engineering', 'Secure Browsing', 'Data Protection'],
    icon: 'ShieldCheck',
    color: '#10B981',
    audience: 'All Employees & Teams',
  },
  {
    id: 'workshops',
    title: 'Cybersecurity Workshops',
    category: 'Workshops',
    description: 'Hands-on technical workshops covering practical cybersecurity skills and tool usage.',
    topics: ['SIEM Tools', 'Network Analysis', 'Web App Security', 'CTF Challenges', 'Lab Environments'],
    icon: 'Laptop2',
    color: '#F59E0B',
    audience: 'IT Professionals & Students',
  },
  {
    id: 'soc',
    title: 'SOC Analyst Training',
    category: 'SOC',
    description: 'Comprehensive SOC analyst training covering threat monitoring, SIEM operations, and incident handling.',
    topics: ['SIEM Operations', 'Log Analysis', 'Threat Hunting', 'Incident Response', 'Alert Triage'],
    icon: 'Monitor',
    color: '#EF4444',
    audience: 'Aspiring SOC Analysts',
  },
  {
    id: 'ethical-hacking',
    title: 'Ethical Hacking Training',
    category: 'Ethical Hacking',
    description: 'Practical ethical hacking and penetration testing training with real-world lab scenarios.',
    topics: ['Reconnaissance', 'Exploitation', 'Privilege Escalation', 'Web App Testing', 'Report Writing'],
    icon: 'Terminal',
    color: '#8B5CF6',
    audience: 'Security Enthusiasts & Professionals',
  },
]
