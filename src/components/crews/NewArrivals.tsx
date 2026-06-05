import { Reveal } from "./Reveal";
import { ProductCard } from "./ProductCard";
import { collections } from "./products";

export function NewArrivals() {
  const items = [collections[0], collections[3], collections[5], collections[2], collections[6], collections[7]];

  return (
    <section id="new-arrivals" className="bg-ink text-ivory py-28 md:py-40 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-gold" />
              <span className="text-[11px] tracking-luxe uppercase text-gold">Just Dropped</span>
            </div>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light max-w-2xl">
              New <em className="not-italic gold-gradient-text">Arrivals</em>
            </h2>
          </div>
          <p className="max-w-md text-ivory/60 text-sm leading-relaxed">
            Trending fashion, premium drops and the latest fits from the CREWS atelier.
          </p>
        </Reveal>
      </div>

      <div className="relative">
        <div className="overflow-x-auto scrollbar-hide snap-x snap-mandatory">
          <div className="flex gap-6 px-6 lg:px-[max(1.5rem,calc((100vw-1280px)/2))] pb-4">
            {items.map((p, i) => (
              <Reveal key={p.id + i} delay={i * 0.06}>
                <div className="w-[78vw] sm:w-[44vw] md:w-[32vw] lg:w-[22vw] flex-shrink-0 snap-start">
                  <ProductCard product={p} dark />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}