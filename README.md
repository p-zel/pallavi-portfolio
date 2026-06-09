# Pallavi S V — Personal Brand Portfolio

Premium cybersecurity portfolio built with Next.js 15, Framer Motion, and Tailwind CSS.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new
3. Import your repository.
4. Click Deploy. Vercel detects Next.js automatically.

## Editing Your Content

All personal data lives in the /data folder. You never need to touch the components.

| File | What it controls |
|---|---|
| data/profile.ts | Name, tagline, contact info, stats |
| data/experience.ts | Work history timeline |
| data/certifications.ts | All certifications and badges |
| data/training.ts | Training programs and services |
| data/publications.ts | Research publications |
| data/projects.ts | Portfolio projects |

### Adding a New Certification

Open data/certifications.ts and add an entry to the array:

```ts
{
  id: 'new-cert-id',
  name: 'Certification Name',
  issuer: 'Issuing Organization',
  issuerShort: 'ORG',
  year: '2025',
  verifyUrl: 'https://verify.example.com',
  color: '#FF0000',
  description: 'What this certification covers.',
  badge: 'ABBR',
},
```

### Adding a New Experience

Open data/experience.ts and add an entry at the top of the array (most recent first):

```ts
{
  id: 'unique-id',
  company: 'Company Name',
  role: 'Your Role',
  period: 'Month Year – Month Year',
  duration: 'X months',
  location: 'City',
  description: 'One sentence overview.',
  highlights: [
    'Key responsibility 1',
    'Key responsibility 2',
  ],
  type: 'full-time', // full-time | consultant | internship
  current: true, // only for your current role
},
```

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- next/font (Orbitron, Syne, Plus Jakarta Sans)

## Project Structure

```
pallavi-portfolio/
├── app/
│   ├── layout.tsx        # SEO metadata, fonts
│   ├── page.tsx          # Page assembly
│   └── globals.css       # Global styles
├── components/
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Impact.tsx
│   ├── About.tsx
│   ├── Expertise.tsx
│   ├── ExperienceTimeline.tsx
│   ├── Certifications.tsx
│   ├── Training.tsx
│   ├── Tools.tsx
│   ├── Publications.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/                 # Edit these to update content
├── public/
│   └── pallavi.jpg       # Professional photo
├── tailwind.config.ts
└── vercel.json
```
