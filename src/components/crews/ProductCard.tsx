import { motion } from "framer-motion";
import { MessageCircle, Eye } from "lucide-react";
import type { Product } from "./products";
import { whatsappOrderUrl } from "@/lib/whatsapp";

export function ProductCard({ product, dark = false }: { product: Product; dark?: boolean }) {
  const priceLabel = product.priceFrom ? `From ${product.price}` : product.price;

  return (
    <motion.div
      whileHover="hover"
      initial="rest"
      animate="rest"
      className="group relative"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <motion.img
          src={product.image}
          alt={product.name}
          width={1024}
          height={1280}
          loading="lazy"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.06 } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover"
        />
        <motion.div
          variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent"
        />
        <motion.div
          variants={{ rest: { y: 20, opacity: 0 }, hover: { y: 0, opacity: 1 } }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-0 right-0 p-5 flex gap-2"
        >
          <button
            type="button"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-ivory text-ink py-3 text-[10px] tracking-luxe uppercase hover:bg-gold transition-colors"
          >
            <Eye className="h-3.5 w-3.5" /> Quick View
          </button>
          <a
            href={whatsappOrderUrl(product.name, priceLabel)}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 bg-gold text-ink py-3 text-[10px] tracking-luxe uppercase hover:bg-ivory transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" /> Order
          </a>
        </motion.div>

        <span className="absolute top-4 left-4 text-[10px] tracking-luxe uppercase text-ivory/80 bg-ink/40 backdrop-blur px-3 py-1">
          {product.category}
        </span>
      </div>

      <div className="pt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className={`font-display text-xl ${dark ? "text-ivory" : "text-ink"}`}>{product.name}</h3>
          {product.rating != null && (
            <p className={`mt-1 text-[11px] tracking-widest ${dark ? "text-ivory/50" : "text-ink/50"}`}>
              ★ {product.rating.toFixed(1)} · Best Seller
            </p>
          )}
        </div>
        <p className={`font-display text-lg ${dark ? "text-gold" : "text-ink"}`}>{priceLabel}</p>
      </div>
    </motion.div>
  );
}