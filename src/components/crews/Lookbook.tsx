import { Reveal } from "./Reveal";
import look1 from "@/assets/look1.jpg";
import look2 from "@/assets/look2.jpg";
import look3 from "@/assets/look3.jpg";
import look4 from "@/assets/look4.jpg";
import hero from "@/assets/hero.jpg";

const shots = [
  { src: look1, h: "row-span-2", label: "Editorial 01" },
  { src: look2, h: "row-span-1", label: "Studio Light" },
  { src: look3, h: "row-span-1", label: "Detail" },
  { src: hero, h: "row-span-2", label: "Campaign" },
  { src: look4, h: "row-span-1", label: "The Polo" },
];

export function Lookbook() {
  return (
    <section className="bg-ivory text-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-ink/40" />
              <span className="text-[11px] tracking-luxe uppercase text-ink/60">Lookbook</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light max-w-xl">
              The CREWS <em className="not-italic text-gold">Identity.</em>
            </h2>
          </div>
          <p className="max-w-md text-ink/60 text-sm leading-relaxed">
            A fashion editorial of fit, fabric and feeling. Captured by our atelier.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 md:grid-rows-2 gap-3 md:gap-5 auto-rows-[28vh] md:auto-rows-[34vh]">
          {shots.map((s, i) => (
            <Reveal key={i} delay={i * 0.08} className={`${s.h} relative overflow-hidden group`}>
              <img
                src={s.src}
                alt={`CREWS lookbook ${s.label}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="absolute bottom-4 left-4 text-[10px] tracking-luxe uppercase text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {s.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}