export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  initials: string
  accentColor: string
  trainingCompleted: string
  rating: number
  text: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1', name: 'Arjun Sharma', role: 'SOC Analyst', company: 'Wipro Technologies',
    initials: 'AS', accentColor: '#DC2626', trainingCompleted: 'SOC Analyst Training',
    rating: 5,
    text: "Pallavi's hands-on lab approach gave me real SOC experience before landing my first job. Her SIEM sessions with Splunk and Wazuh were incredibly detailed. Joined Wipro as SOC Analyst 2 months after completing the course.",
  },
  {
    id: '2', name: 'Priya Nair', role: 'Security Engineer', company: 'Infosys',
    initials: 'PN', accentColor: '#F97316', trainingCompleted: 'Ethical Hacking & VAPT',
    rating: 5,
    text: "The ethical hacking training was unlike anything I found online. Real attack scenarios, actual lab environments, and Pallavi's mentorship made all the difference for my CEH prep. Cleared on the first attempt.",
  },
  {
    id: '3', name: 'Mohammed Rafiq', role: 'IT Security Lead', company: 'Accenture',
    initials: 'MR', accentColor: '#EAB308', trainingCompleted: 'Corporate Security Awareness',
    rating: 5,
    text: "As a corporate trainer she knows exactly what companies need. The security awareness program she delivered to our 200-person team was professional, engaging, and immediately actionable. Phishing incidents dropped significantly.",
  },
  {
    id: '4', name: 'Sneha Rao', role: 'Penetration Tester', company: 'HCL Technologies',
    initials: 'SR', accentColor: '#22C55E', trainingCompleted: 'Career Mentorship Program',
    rating: 5,
    text: "Pallavi's career mentorship helped me structure my learning path, target the right certifications, and build a resume that got noticed. She genuinely invests time in her students' success. Highly recommended.",
  },
  {
    id: '5', name: 'Karthik Reddy', role: 'Information Security Analyst', company: 'Mphasis',
    initials: 'KR', accentColor: '#DC2626', trainingCompleted: 'CompTIA Security+ Prep',
    rating: 5,
    text: "Cleared Security+ on the first attempt. Pallavi's teaching style makes complex topics approachable and her exam strategies were spot on. The structured roadmap she provided was exactly what I needed.",
  },
]
