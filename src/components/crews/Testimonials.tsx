import { Reveal } from "./Reveal";
import { Quote } from "lucide-react";

const reviews = [
  {
    name: "Arjun R.",
    role: "Chennai",
    body: "The fit and fabric are unmatched. CREWS is now my go-to for every important occasion.",
  },
  {
    name: "Karthik M.",
    role: "Villupuram",
    body: "Walked into the store, walked out feeling brand new. The WhatsApp ordering is incredibly simple.",
  },
  {
    name: "Vignesh S.",
    role: "Pondicherry",
    body: "Premium quality at a price that feels honest. The formal shirts are absolutely tailored to perfection.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-ink text-ivory py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-luxe uppercase text-gold">Voices</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light">
            Words from <em className="not-italic gold-gradient-text">our gentlemen.</em>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.1}>
              <div className="glass border border-white/10 p-8 h-full">
                <Quote className="h-7 w-7 text-gold" strokeWidth={1.2} />
                <p className="mt-6 font-display text-2xl leading-snug text-ivory/90">
                  “{r.body}”
                </p>
                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-sm tracking-widest uppercase text-ivory">{r.name}</p>
                  <p className="text-[11px] tracking-luxe uppercase text-ivory/50 mt-1">{r.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}