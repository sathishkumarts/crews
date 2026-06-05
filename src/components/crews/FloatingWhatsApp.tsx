import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_GENERIC } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  return (
    <motion.a
      href={WHATSAPP_GENERIC}
      target="_blank"
      rel="noreferrer"
      aria-label="Order on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.5, type: "spring", stiffness: 200, damping: 20 }}
      className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-full bg-gold text-ink shadow-2xl flex items-center justify-center hover:bg-ivory transition-colors"
    >
      <span className="absolute inset-0 rounded-full bg-gold animate-ping opacity-30" />
      <MessageCircle className="h-6 w-6 relative" />
    </motion.a>
  );
}