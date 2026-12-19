import { motion, useReducedMotion } from "motion/react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../lib/whatsapp";

export default function WhatsAppFab() {
  const reduce = useReducedMotion();
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir aromatizadores AromaMax por WhatsApp"
      whileHover={reduce ? undefined : { scale: 1.08 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-5 right-5 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-sage text-white shadow-lg"
    >
      <WhatsAppIcon size={24} />
    </motion.a>
  );
}
