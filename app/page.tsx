import Navigation       from '@/components/Navigation'
import Hero             from '@/components/Hero'
import WhatIDo          from '@/components/WhatIDo'
import ImpactNumbers    from '@/components/ImpactNumbers'
import ExpertiseRoadmap from '@/components/ExpertiseRoadmap'
import Projects         from '@/components/Projects'
import TrainingPrograms from '@/components/TrainingPrograms'
import Certifications   from '@/components/Certifications'
import Testimonials     from '@/components/Testimonials'
import WhyWorkWithMe    from '@/components/WhyWorkWithMe'
import Contact          from '@/components/Contact'
import Footer           from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <WhatIDo />
      <ImpactNumbers />
      <ExpertiseRoadmap />
      <Projects />
      <TrainingPrograms />
      <Certifications />
      <Testimonials />
      <WhyWorkWithMe />
      <Contact />
      <Footer />
    </main>
  )
}
