export interface Publication {
  id: string
  title: string
  type: string
  year: string
  description: string
  tags: string[]
  url?: string
  doi?: string
}

export const publications: Publication[] = [
  {
    id: 'autoencoder-malware',
    title: 'Auto Encoder Based Malware Detection Using Machine Learning',
    type: 'Research Paper',
    year: '2024',
    description: 'A research paper exploring the application of autoencoder neural networks for detecting malware patterns. The study demonstrates how unsupervised machine learning techniques achieve high accuracy in identifying unknown malware variants through anomaly detection.',
    tags: ['Machine Learning', 'Malware Detection', 'AutoEncoder', 'Deep Learning', 'Cybersecurity'],
    url: '#',
  },
]
