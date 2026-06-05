import { Reveal } from "./Reveal";
import { ProductCard } from "./ProductCard";
import { bestSellers } from "./products";

export function BestSellers() {
  return (
    <section id="best-sellers" className="bg-ivory text-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="h-px w-10 bg-gold" />
            <span className="text-[11px] tracking-luxe uppercase text-gold">Most Loved</span>
            <span className="h-px w-10 bg-gold" />
          </div>
          <h2 className="font-display text-5xl md:text-6xl leading-[0.95] font-light">
            Best <em className="not-italic text-gold">Sellers</em>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
          {bestSellers.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}