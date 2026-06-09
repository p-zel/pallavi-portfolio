export interface Certification {
  id: string
  name: string
  issuer: string
  issuerShort: string
  year: string
  credentialId?: string
  verifyUrl?: string
  color: string
  description: string
  badge: string
}

export const certifications: Certification[] = [
  {
    id: 'security-plus',
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    issuerShort: 'CompTIA',
    year: '2024',
    verifyUrl: 'https://www.credly.com/users/pallavi-sv/badges',
    color: '#FF0000',
    description: 'Industry-standard certification covering network security, threats, cryptography, and risk management.',
    badge: 'SEC+',
  },
  {
    id: 'cysa-plus',
    name: 'CompTIA CySA+',
    issuer: 'CompTIA',
    issuerShort: 'CompTIA',
    year: '2024',
    verifyUrl: 'https://www.credly.com/badges/23414963-4cb5-4d79-acb2-9e976ed91d58/linked_in_profile',
    color: '#FF4400',
    description: 'Advanced certification in cybersecurity analytics, threat detection, and behavioral analytics.',
    badge: 'CySA+',
  },
  {
    id: 'a-plus',
    name: 'CompTIA A+',
    issuer: 'CompTIA',
    issuerShort: 'CompTIA',
    year: '2023',
    verifyUrl: 'https://www.credly.com/users/pallavi-sv/badges',
    color: '#FF6600',
    description: 'Foundation IT certification covering hardware, networking, operating systems, and troubleshooting.',
    badge: 'A+',
  },
  {
    id: 'ceh-v13',
    name: 'CEHv13',
    issuer: 'EC-Council',
    issuerShort: 'EC-Council',
    year: '2024',
    verifyUrl: 'https://aspen.eccouncil.org/VerifyBadge',
    color: '#6B21A8',
    description: 'Certified Ethical Hacker certification covering penetration testing and attack methodologies.',
    badge: 'CEH',
  },
  {
    id: 'csap',
    name: 'CompTIA Security Analytics Professional',
    issuer: 'CompTIA',
    issuerShort: 'CSAP',
    year: '2024',
    verifyUrl: 'https://www.credly.com/badges/fdf01692-8d78-4824-a87e-f3092daa9508/linked_in',
    color: '#0066CC',
    description: 'Stackable certification recognizing expertise in security analytics and incident response.',
    badge: 'CSAP',
  },
  {
    id: 'intro-cyber',
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    issuerShort: 'Cisco',
    year: '2023',
    verifyUrl: 'https://www.credly.com/badges/26061ce9-bd08-45ba-8c5f-ec145574cb53/linked_in_profile',
    color: '#00A0B0',
    description: 'Foundational course covering cybersecurity career paths, threats, and protection strategies.',
    badge: 'CISCO',
  },
]
