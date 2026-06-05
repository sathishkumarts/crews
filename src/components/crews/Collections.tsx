import { Reveal } from "./Reveal";
import { ProductCard } from "./ProductCard";
import { collections } from "./products";

export function Collections() {
  return (
    <section id="collections" className="bg-ivory text-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-ink/40" />
              <span className="text-[11px] tracking-luxe uppercase text-ink/60">The Edit</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light max-w-2xl">
              Featured <em className="not-italic text-gold">Collections</em>
            </h2>
          </div>
          <p className="max-w-md text-ink/60 text-sm leading-relaxed">
            Eight pillars of the CREWS wardrobe. Each piece tailored, considered,
            and ready to define your identity.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {collections.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}