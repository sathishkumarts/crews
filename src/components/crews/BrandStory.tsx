import { Scissors, Award, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

const pillars = [
  { icon: Award, title: "Premium Fabric", body: "Sourced from the finest mills. Soft to the touch, built to last." },
  { icon: Scissors, title: "Perfect Fit", body: "Tailored silhouettes engineered for the modern gentleman." },
  { icon: Sparkles, title: "Timeless Designs", body: "Pieces that outlast trends and define a lasting identity." },
];

export function BrandStory() {
  return (
    <section id="about" className="bg-ivory text-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-12 gap-16">
        <Reveal className="lg:col-span-5">
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-ink/40" />
            <span className="text-[11px] tracking-luxe uppercase text-ink/60">The House of CREWS</span>
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light">
            Where timeless style meets <em className="not-italic text-gold">unbeatable comfort.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7 lg:pt-4">
          <p className="text-base md:text-lg text-ink/70 leading-relaxed font-light max-w-xl">
            Introducing CREWS — a premium menswear house where every collection is
            considered with obsessive attention to detail. From hand-selected
            materials to confident fits and modern elegance, each piece is built
            for the man who refuses to blend in.
          </p>

          <div className="mt-14 grid sm:grid-cols-3 gap-px bg-ink/10">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.15 + i * 0.1}>
                <div className="bg-ivory p-7 h-full">
                  <p.icon className="h-7 w-7 text-gold" strokeWidth={1.2} />
                  <h3 className="mt-6 font-display text-xl">{p.title}</h3>
                  <p className="mt-2 text-sm text-ink/60 leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}