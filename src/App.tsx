import { Navbar } from "@/components/crews/Navbar";
import { Hero } from "@/components/crews/Hero";
import { BrandStory } from "@/components/crews/BrandStory";
import { Collections } from "@/components/crews/Collections";
import { NewArrivals } from "@/components/crews/NewArrivals";
import { BestSellers } from "@/components/crews/BestSellers";
import { WhyChoose } from "@/components/crews/WhyChoose";
import { Lookbook } from "@/components/crews/Lookbook";
import { Testimonials } from "@/components/crews/Testimonials";
import { WhatsAppBanner } from "@/components/crews/WhatsAppBanner";
import { Contact } from "@/components/crews/Contact";
import { Footer } from "@/components/crews/Footer";
import { FloatingWhatsApp } from "@/components/crews/FloatingWhatsApp";
import { ScrollProgress } from "@/components/crews/ScrollProgress";

export default function App() {
  return (
    <main className="bg-ivory">
      <ScrollProgress />
      <Navbar />
      <Hero />
      <BrandStory />
      <Collections />
      <NewArrivals />
      <BestSellers />
      <WhyChoose />
      <Lookbook />
      <Testimonials />
      <WhatsAppBanner />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
