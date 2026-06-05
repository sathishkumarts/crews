import { MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";
import { WHATSAPP_GENERIC } from "@/lib/whatsapp";

export function WhatsAppBanner() {
  return (
    <section className="bg-ivory py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="relative overflow-hidden bg-ink text-ivory p-10 md:p-20 text-center">
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative">
              <span className="inline-block text-[11px] tracking-luxe uppercase text-gold">
                Shop The CREWS Way
              </span>
              <h2 className="mt-5 font-display text-4xl md:text-6xl leading-[1] font-light max-w-3xl mx-auto">
                Order any piece directly via <em className="not-italic gold-gradient-text">WhatsApp.</em>
              </h2>
              <p className="mt-6 text-ivory/65 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
                Send a message, get sizing, confirm in seconds. Personal service from
                our Villupuram atelier, straight to your phone.
              </p>
              <a
                href={WHATSAPP_GENERIC}
                target="_blank"
                rel="noreferrer"
                className="mt-10 inline-flex items-center gap-3 bg-gold text-ink px-9 py-4 text-xs tracking-luxe uppercase hover:bg-ivory transition-colors duration-500"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}