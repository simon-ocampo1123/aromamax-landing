import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../lib/whatsapp";

export default function AromaDetailPanel({ aroma }) {
  const reduce = useReducedMotion();
  const y = reduce ? 0 : 8;

  return (
    <div className="relative z-20 mx-auto mt-6 flex min-h-[19rem] w-full max-w-md flex-col items-center px-5 text-center opacity-100">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={aroma.id}
          initial={{ opacity: 0, y }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -y }}
          transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
          className="flex w-full flex-col items-center"
        >
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#FDF6E2] px-5 py-1.5 text-xs font-bold tracking-wider text-[#7A5908] shadow-sm">
            AROMA DESTACADO
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold text-[#111827] md:text-3xl">{aroma.name}</h2>
          <p
            className="mt-2 flex flex-wrap items-center justify-center gap-x-2 font-medium"
            style={{ color: aroma.accent }}
          >
            {aroma.notes.map((n, i) => (
              <span key={n} className="flex items-center gap-2">
                {i > 0 && <span className="text-[#4B5563]/60">•</span>}
                {n}
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-sm text-[#4B5563]">{aroma.description}</p>
          <a
            href={waLink(aroma.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Pedir aromatizador AromaMax ${aroma.name} de 70 ml por WhatsApp`}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sage px-7 py-3.5 font-semibold text-white shadow-md transition hover:brightness-110 md:w-auto"
          >
            <WhatsAppIcon size={20} /> Pedir por WhatsApp
          </a>
          <p className="mt-3 text-sm text-[#4B5563]">70 ml • Larga duración</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
