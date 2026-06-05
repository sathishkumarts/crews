import { Logo } from "./Logo";
import { Instagram, Facebook, MessageCircle } from "lucide-react";
import { WHATSAPP_GENERIC } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-ink text-ivory pt-24 pb-10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="md:col-span-5">
            <Logo className="h-12" />
            <p className="mt-6 text-ivory/55 text-sm leading-relaxed max-w-sm">
              CREWS — premium menswear crafted for the modern gentleman. Born in
              Villupuram. Worn across Tamil Nadu.
            </p>
          </div>

          <FooterCol title="Explore" links={[
            ["Home", "#home"],
            ["Collections", "#collections"],
            ["New Arrivals", "#new-arrivals"],
            ["Best Sellers", "#best-sellers"],
          ]} />
          <FooterCol title="Collections" links={[
            ["Premium Shirts", "#collections"],
            ["Formal Shirts", "#collections"],
            ["Polo T-Shirts", "#collections"],
            ["Trousers & Jeans", "#collections"],
          ]} />
          <div className="md:col-span-2">
            <p className="text-[11px] tracking-luxe uppercase text-gold mb-5">Contact</p>
            <ul className="space-y-3 text-sm text-ivory/65">
              <li>+91 99903 43478</li>
              <li>info@crewsclothing.in</li>
              <li>Villupuram, TN</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-xs text-ivory/45 tracking-wide">
            © {new Date().getFullYear()} CREWS · Get Identified. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <Social href="https://instagram.com" label="Instagram"><Instagram className="h-4 w-4" /></Social>
            <Social href="https://facebook.com" label="Facebook"><Facebook className="h-4 w-4" /></Social>
            <Social href={WHATSAPP_GENERIC} label="WhatsApp"><MessageCircle className="h-4 w-4" /></Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="md:col-span-2">
      <p className="text-[11px] tracking-luxe uppercase text-gold mb-5">{title}</p>
      <ul className="space-y-3 text-sm">
        {links.map(([l, h]) => (
          <li key={l}>
            <a href={h} className="text-ivory/65 hover:text-gold transition-colors">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="h-9 w-9 border border-white/15 flex items-center justify-center text-ivory/70 hover:border-gold hover:text-gold transition-colors"
    >
      {children}
    </a>
  );
}