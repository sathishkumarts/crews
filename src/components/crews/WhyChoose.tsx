import { Gem, Ruler, Crown, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";

const items = [
  { icon: Gem, title: "Premium Quality", body: "Finest materials and meticulous craftsmanship in every stitch." },
  { icon: Ruler, title: "Perfect Fit", body: "Tailored silhouettes engineered for confidence and comfort." },
  { icon: Crown, title: "Timeless Style", body: "Fashion that transcends seasons and never goes out of trend." },
  { icon: ShieldCheck, title: "Trusted Brand", body: "The choice of stylish, discerning men across Tamil Nadu." },
];

export function WhyChoose() {
  return (
    <section className="bg-ink text-ivory py-28 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--gold), transparent 40%), radial-gradient(circle at 80% 70%, var(--gold), transparent 40%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-luxe uppercase text-gold">Why CREWS</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light">
            Built on <em className="not-italic gold-gradient-text">four pillars.</em>
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-ivory/10">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="bg-ink p-9 h-full group hover:bg-[oklch(0.16_0.005_60)] transition-colors duration-500">
                <it.icon className="h-9 w-9 text-gold group-hover:scale-110 transition-transform duration-500" strokeWidth={1.1} />
                <h3 className="mt-8 font-display text-2xl text-ivory">{it.title}</h3>
                <p className="mt-3 text-sm text-ivory/55 leading-relaxed">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}