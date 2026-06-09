export interface CaseStudy {
  id: string
  number: string
  title: string
  category: string
  tagline: string
  problem: string
  approach: string
  tools: string[]
  outcome: string
  metric: string
  accentColor: string
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'soc-training', number: '01',
    title: 'Corporate SOC Training Program',
    category: 'Corporate Training',
    tagline: 'Built a 50-person SOC team capability from ground up',
    problem: 'A mid-size IT firm lacked skilled SOC analysts for their newly established security operations center. Existing staff had minimal SIEM experience with no structured learning path.',
    approach: 'Designed a 6-week intensive program combining Splunk and Wazuh lab environments with real attack simulation scenarios. Delivered theoretical frameworks paired with hands-on incident handling workflows.',
    tools: ['Splunk', 'Wazuh', 'Kali Linux', 'Wireshark', 'TryHackMe'],
    outcome: '50 analysts completed the program. 92% passed CompTIA Security+ within 90 days. SOC team detected and responded to their first live threat within 2 weeks of program completion.',
    metric: '92% Certification Pass Rate',
    accentColor: '#DC2626',
  },
  {
    id: 'security-awareness', number: '02',
    title: 'Enterprise Security Awareness Campaign',
    category: 'Security Consulting',
    tagline: 'Reduced phishing risk by 88% across a 500-person organization',
    problem: 'An organization experienced 3 major phishing incidents in a single quarter. Executive team needed a scalable security awareness program for non-technical staff across all departments.',
    approach: 'Conducted risk assessment, designed role-based training modules, delivered live workshops, and implemented simulated phishing exercises with measurable reporting to track improvement over 3 months.',
    tools: ['GoPhish', 'KnowBe4', 'Custom Labs', 'Assessment Frameworks'],
    outcome: 'Phishing click rate reduced from 34% to 4% in 3 months. Zero security incidents attributable to human error in the following quarter. Board approved expanded program.',
    metric: '88% Risk Reduction',
    accentColor: '#F97316',
  },
  {
    id: 'vapt', number: '03',
    title: 'Web Application Security Assessment',
    category: 'VAPT & Consulting',
    tagline: 'Secured FinTech platform before launch day',
    problem: 'FinTech startup required comprehensive security assessment before product launch. Concerned about OWASP Top 10 vulnerabilities, API security, and potential data exposure risks for financial data.',
    approach: 'Conducted thorough VAPT using manual penetration testing combined with automated scanning. Documented all findings with CVSS severity ratings, proof-of-concept exploits, and detailed remediation guidance.',
    tools: ['Burp Suite', 'Nmap', 'OWASP ZAP', 'Metasploit', 'Nessus'],
    outcome: 'Identified 12 critical and 18 medium vulnerabilities. Provided prioritized remediation roadmap. Client achieved clean security audit and launched on schedule. Zero post-launch security incidents in 6 months.',
    metric: '30 Vulnerabilities Resolved',
    accentColor: '#EAB308',
  },
]
