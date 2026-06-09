export interface Project {
  id: string
  title: string
  description: string
  tags: string[]
  year: string
  type: string
  link?: string
}

export const projects: Project[] = [
  {
    id: 'soc-lab',
    title: 'SOC Analyst Lab Environment',
    description: 'Built a complete SOC lab using Wazuh SIEM, Ubuntu Server, and Kali Linux for hands-on threat detection and incident response training.',
    tags: ['Wazuh', 'SIEM', 'Linux', 'Incident Response'],
    year: '2024',
    type: 'Lab Setup',
  },
  {
    id: 'security-awareness',
    title: 'Security Awareness Training Program',
    description: 'Developed a comprehensive security awareness curriculum covering phishing, social engineering, and secure digital practices for corporate teams.',
    tags: ['Training', 'Phishing', 'Social Engineering', 'Awareness'],
    year: '2024',
    type: 'Curriculum Design',
  },
  {
    id: 'vapt-report',
    title: 'Web Application VAPT Assessment',
    description: 'Conducted vulnerability assessment and penetration testing on web applications using Burp Suite and OWASP methodology with detailed remediation report.',
    tags: ['VAPT', 'Burp Suite', 'OWASP', 'Penetration Testing'],
    year: '2024',
    type: 'Security Assessment',
  },
  {
    id: 'splunk-dashboard',
    title: 'Splunk Security Monitoring Dashboard',
    description: 'Designed and implemented a real-time security monitoring dashboard in Splunk for threat visualization and incident tracking.',
    tags: ['Splunk', 'Dashboard', 'Threat Monitoring', 'SIEM'],
    year: '2025',
    type: 'Tool Implementation',
  },
]
