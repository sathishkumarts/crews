import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import { WHATSAPP_GENERIC } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full overflow-hidden bg-ink">
      <motion.img
        src={heroImg}
        alt="CREWS premium menswear model in black tailored shirt"
        width={1536}
        height={1920}
        className="absolute inset-0 h-full w-full object-cover object-[center_15%] opacity-70"
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-40 pb-24 min-h-screen flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="h-px w-12 bg-gold" />
          <span className="text-gold text-[11px] tracking-luxe uppercase">Premium Menswear · Est. Villupuram</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-ivory text-[15vw] md:text-[10vw] lg:text-[8.5rem] leading-[0.9] font-light max-w-5xl"
        >
          Own Your <em className="not-italic gold-gradient-text font-medium">Style.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-8 max-w-xl text-ivory/70 text-base md:text-lg font-light leading-relaxed"
        >
          Premium menswear crafted for modern gentlemen. Tailored fabrics,
          refined silhouettes, an identity worth wearing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#collections"
            className="group inline-flex items-center justify-center gap-3 bg-ivory text-ink px-9 py-4 text-xs tracking-luxe uppercase hover:bg-gold transition-all duration-500"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href={WHATSAPP_GENERIC}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-3 border border-ivory/40 text-ivory px-9 py-4 text-xs tracking-luxe uppercase hover:border-gold hover:text-gold transition-all duration-500"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Order
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="absolute bottom-10 left-6 right-6 max-w-7xl mx-auto flex items-end justify-between"
        >
          <div className="hidden md:flex items-center gap-3 text-ivory/50 text-[10px] tracking-luxe uppercase">
            <span className="h-px w-8 bg-ivory/30" /> Scroll
          </div>
          <div className="text-right text-ivory/60 text-xs tracking-widest">
            <div className="font-display text-2xl text-gold leading-none">SS · 26</div>
            <div className="mt-1 uppercase tracking-luxe text-[10px]">The Identity Edit</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}