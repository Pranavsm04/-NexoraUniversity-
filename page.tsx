import { HeroSection } from "@/components/hero-section"
import {
  AboutSection,
  AcademicsSection,
  ResearchSection,
  HealthCareSection,
  CampusLifeSection,
  AthleticsSection,
  AdmissionSection,
  EventsSection,
  NewsSection,
  FooterSection,
} from "@/components/scroll-sections"
import { Chatbot } from "@/components/chatbot"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <AcademicsSection />
      <ResearchSection />
      <HealthCareSection />
      <CampusLifeSection />
      <AthleticsSection />
      <AdmissionSection />
      <EventsSection />
      <NewsSection />
      <FooterSection />
      <Chatbot />
    </main>
  )
}
