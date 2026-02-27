import { HeroSection } from "@/components/presentation/hero-section"
import { StickyNav } from "@/components/presentation/sticky-nav"
import { PresentationMotion } from "@/components/presentation/presentation-motion"
import { Section1MoDau } from "@/components/presentation/section-1-mo-dau"
import { Section2BoiCanh } from "@/components/presentation/section-2-boi-canh"
import { Section3TuDuy } from "@/components/presentation/section-3-tu-duy"
import { Section4PhuHop } from "@/components/presentation/section-4-phu-hop"
import { Section5BanChat } from "@/components/presentation/section-5-ban-chat"
import { Section6LienHe } from "@/components/presentation/section-6-lien-he"
import { Section7KetLuan } from "@/components/presentation/section-7-ket-luan"
import { Footer } from "@/components/presentation/footer"
import { ChatbotWidget } from "@/components/presentation/chatbot-widget"
import { ScrollToTopButton } from "@/components/presentation/scroll-to-top-button"
import { NewYearSideBanners } from "@/components/presentation/new-year-side-banners"

export default function Page() {
  return (
    <main>
      <PresentationMotion />
      <HeroSection />
      <StickyNav />
      <div className="relative">
        <NewYearSideBanners />
        <Section1MoDau />
        <Section2BoiCanh />
        <Section3TuDuy />
        <Section4PhuHop />
        <Section5BanChat />
        <Section6LienHe />
        <Section7KetLuan />
        <Footer />
      </div>
      <ScrollToTopButton />
      <ChatbotWidget />
    </main>
  )
}
