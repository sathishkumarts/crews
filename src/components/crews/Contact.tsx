import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { WHATSAPP_GENERIC } from "@/lib/whatsapp";

export function Contact() {
  return (
    <section id="contact" className="bg-ivory text-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-16">
          <div className="flex items-center gap-3 mb-5">
            <span className="h-px w-10 bg-ink/40" />
            <span className="text-[11px] tracking-luxe uppercase text-ink/60">Visit · Call · Message</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light max-w-3xl">
            Visit the <em className="not-italic text-gold">CREWS</em> atelier.
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10">
          <Reveal>
            <div className="space-y-8">
              <Info icon={MapPin} title="Store Address" body={<>No.432 Royal Guest House Building,<br/>Near Collector Office, Villupuram,<br/>Tamil Nadu – 605602</>} />
              <Info icon={Phone} title="Phone" body={<a href="tel:+919990343478" className="hover:text-gold transition-colors">+91 99903 43478</a>} />
              <Info icon={MessageCircle} title="WhatsApp" body={<a href={WHATSAPP_GENERIC} target="_blank" rel="noreferrer" className="hover:text-gold transition-colors">+91 99903 43478</a>} />
              <Info icon={Mail} title="Email" body={<a href="mailto:info@crewsclothing.in" className="hover:text-gold transition-colors">info@crewsclothing.in</a>} />
              <Info icon={Clock} title="Store Timings" body={<>Mon — Sun · 10:00 AM — 9:30 PM</>} />

              <div className="pt-4 flex items-center gap-3">
                <span className="text-[11px] tracking-luxe uppercase text-ink/50 mr-2">Follow</span>
                <SocialLink href="https://instagram.com" label="Instagram"><Instagram className="h-4 w-4" /></SocialLink>
                <SocialLink href="https://facebook.com" label="Facebook"><Facebook className="h-4 w-4" /></SocialLink>
                <SocialLink href={WHATSAPP_GENERIC} label="WhatsApp"><MessageCircle className="h-4 w-4" /></SocialLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full overflow-hidden bg-ink">
              <iframe
                title="CREWS store location"
                src="https://www.google.com/maps?q=Collector+Office+Villupuram+Tamil+Nadu&output=embed"
                loading="lazy"
                className="absolute inset-0 h-full w-full grayscale contrast-110"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Info({ icon: Icon, title, body }: { icon: typeof MapPin; title: string; body: React.ReactNode }) {
  return (
    <div className="flex gap-5">
      <div className="h-11 w-11 flex-shrink-0 border border-ink/15 flex items-center justify-center text-gold">
        <Icon className="h-4 w-4" strokeWidth={1.4} />
      </div>
      <div>
        <p className="text-[11px] tracking-luxe uppercase text-ink/50">{title}</p>
        <div className="mt-1.5 text-base text-ink leading-relaxed">{body}</div>
      </div>
    </div>
  );
}

function SocialLink({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="h-10 w-10 border border-ink/20 flex items-center justify-center text-ink hover:bg-ink hover:text-ivory transition-colors"
    >
      {children}
    </a>
  );
}