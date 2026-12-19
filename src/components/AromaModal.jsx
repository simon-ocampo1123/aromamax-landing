import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { X, Home, Car, Timer, Droplets, SprayCan, FlaskConical } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../lib/whatsapp";

const purposes = [
  { icon: Home, label: "Hogar / Oficina" },
  { icon: Car, label: "Vehículo" },
  { icon: Timer, label: "Esencia de larga duración" },
];
const packaging = [
  { icon: Droplets, text: "Contenido neto 70 ml" },
  { icon: SprayCan, text: "Atomizador con gatillo ergonómico de brisa fina" },
  { icon: FlaskConical, text: "Envase verde protector de la esencia" },
];

export default function AromaModal({ aroma, onClose }) {
  const reduce = useReducedMotion();
  const closeRef = useRef(null);
  const spring = reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 28, mass: 0.8 };

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4 backdrop-blur-md"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby="aroma-modal-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.88, y: reduce ? 0 : 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: reduce ? 0 : 12 }}
        transition={spring}
        className="relative grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-3xl bg-ice shadow-2xl md:grid-cols-2 md:overflow-hidden"
      >
        <button ref={closeRef} onClick={onClose} aria-label="Cerrar"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/80 text-carbon shadow-sm backdrop-blur transition-all duration-200 hover:scale-105 hover:bg-carbon hover:text-white active:scale-95">
          <X size={18} strokeWidth={1.8} />
        </button>

        <div className="flex h-64 items-center justify-center p-6 md:h-auto md:min-h-[34rem] md:p-10"
          style={{ backgroundColor: aroma.bg }}>
          <img
            src={aroma.image}
            alt={`Aromatizador AromaMax ${aroma.name} de 70 ml para hogar y vehículo`}
            width={1752}
            height={2336}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain drop-shadow-xl"
          />
        </div>

        <div className="flex flex-col md:max-h-[90vh] md:overflow-y-auto">
          <div className="flex-1 space-y-5 p-6 md:p-9">
            <span className="inline-block rounded-full px-4 py-1 text-xs font-bold tracking-wider"
              style={{ color: aroma.accent, backgroundColor: `${aroma.accent}1f`, border: `1px solid ${aroma.accent}40` }}>
              AROMA DESTACADO • 70 ML
            </span>
            <div>
              <h2 id="aroma-modal-title" className="font-serif text-4xl font-semibold leading-tight">{aroma.name}</h2>
              <p className="mt-1 text-carbon/55">{aroma.subtitle}</p>
            </div>
            <p className="text-carbon/80">{aroma.sensory}</p>

            <ul className="flex flex-wrap gap-2" aria-label="Notas olfativas">
              {aroma.notes.map((n) => (
                <li key={n} className="rounded-full border px-3 py-1 text-sm"
                  style={{ borderColor: `${aroma.accent}55`, color: aroma.accent }}>{n}</li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-2">
              {purposes.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 rounded-2xl bg-white p-3 text-center text-xs text-carbon/75 shadow-sm">
                  <Icon size={22} strokeWidth={1.4} className="text-sage" />
                  {label}
                </div>
              ))}
            </div>

            <ul className="space-y-2 border-t border-black/5 pt-4 text-sm text-carbon/70">
              {packaging.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Icon size={16} strokeWidth={1.5} className="shrink-0 text-gold" /> {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="sticky bottom-0 space-y-2 border-t border-black/5 bg-ice/95 p-4 backdrop-blur md:px-9 md:pb-8">
            <a
              href={waLink(aroma.whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedir aromatizador AromaMax ${aroma.name} de 70 ml por WhatsApp`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sage px-6 py-3.5 font-semibold text-white shadow-md transition hover:brightness-110"
            >
              <WhatsAppIcon size={20} /> Pedir por WhatsApp
            </a>
            <button onClick={onClose} className="w-full py-1.5 text-sm text-carbon/55 transition hover:text-carbon">
              Seguir explorando aromas
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
