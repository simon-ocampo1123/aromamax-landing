import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../lib/whatsapp";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Nuestros Aromas", href: "#aromas" },
  { label: "Beneficios", href: "#beneficios" },
  { label: "Hogar & Auto", href: "#hogar-auto" },
];

export function Logo({ light = false }) {
  return (
    <a href="#inicio" className="flex items-end gap-0.5 font-serif text-2xl italic font-semibold leading-none">
      <span className={light ? "text-white" : "text-carbon"}>Aroma</span>
      <span className="text-gold">Max</span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-ice/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden md:flex items-center gap-8 text-sm text-carbon/70">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-carbon">{l.label}</a>
          ))}
        </nav>
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir aromatizadores AromaMax por WhatsApp"
          className="hidden md:inline-flex items-center gap-2 rounded-lg bg-carbon px-4 py-2 text-sm font-semibold text-white transition hover:bg-carbon/85"
        >
          <WhatsAppIcon size={18} /> Pedir por WhatsApp
        </a>
        <div className="flex items-center gap-4 md:hidden">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contactar a AromaMax por WhatsApp"
            className="text-sage"
          >
            <WhatsAppIcon size={28} />
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-label="Menú" aria-expanded={open}>
            {open ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/5 md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-3">
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="py-2 text-carbon/80">{l.label}</a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
