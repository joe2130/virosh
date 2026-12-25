import { AboutPreview } from '@/components/sections/AboutPreview'
import { ContactCTA } from '@/components/sections/ContactCTA'
import { ContactPreview } from '@/components/sections/ContactPreview'
import { Hero } from '@/components/sections/Hero'
import { Industries } from '@/components/sections/Industries'
import { ServicesGrid } from '@/components/sections/ServicesGrid'
import { VisionMission } from '@/components/sections/VisionMission'
import { WhyVirosh } from '@/components/sections/WhyVirosh'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid />
      <WhyVirosh />
      <Industries />
      <VisionMission />
      <ContactCTA />
      <ContactPreview />
    </>
  )
}
