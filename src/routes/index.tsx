import { createFileRoute } from "@tanstack/react-router";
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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CREWS — Premium Menswear · Get Identified · Villupuram" },
      { name: "description", content: "CREWS is a premium menswear house in Villupuram offering shirts, polos, trousers, jeans and accessories. Own your style. Order on WhatsApp." },
      { property: "og:title", content: "CREWS — Premium Menswear · Get Identified" },
      { property: "og:description", content: "Luxury menswear crafted for the modern gentleman. Shop premium shirts, polos, trousers, jeans and accessories from CREWS, Villupuram." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ClothingStore",
        name: "CREWS",
        slogan: "Get Identified",
        image: "/favicon.ico",
        telephone: "+91-9990343478",
        address: {
          "@type": "PostalAddress",
          streetAddress: "No.432 Royal Guest House Building, Near Collector Office",
          addressLocality: "Villupuram",
          addressRegion: "Tamil Nadu",
          postalCode: "605602",
          addressCountry: "IN",
        },
        priceRange: "₹₹",
      }),
    }],
  }),
  component: Index,
});

function Index() {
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
