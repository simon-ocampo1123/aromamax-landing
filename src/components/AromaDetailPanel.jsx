import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import WhatsAppIcon from "./WhatsAppIcon";
import { waLink } from "../lib/whatsapp";

export default function AromaDetailPanel({ aroma }) {
  const reduce = useReducedMotion();
  const y = reduce ? 0 : 8;

  return (
    <div className="mx-auto mt-6 flex min-h-[19rem] w-full max-w-md flex-col items-center px-5 text-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={aroma.id}
          initial={{ opacity: 0, y }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -y }}
          transition={{ duration: reduce ? 0 : 0.18, ease: "easeOut" }}
          className="flex w-full flex-col items-center"
        >
          <span className="rounded-full bg-gradient-to-r from-[#c9a227] via-gold to-[#e6c964] px-5 py-1.5 text-xs font-bold tracking-wider text-carbon/80 shadow-sm">
            AROMA DESTACADO
          </span>
          <h2 className="mt-3 font-serif text-4xl font-semibold md:text-3xl">{aroma.name}</h2>
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 text-carbon/60">
            {aroma.notes.map((n, i) => (
              <span key={n} className="flex items-center gap-2">
                {i > 0 && <span className="text-carbon/30">•</span>}
                {n}
              </span>
            ))}
          </p>
          <p className="mt-3 max-w-sm text-carbon/80">{aroma.description}</p>
          <a
            href={waLink(aroma.whatsappText)} target="_blank" rel="noreferrer"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sage px-7 py-3.5 font-semibold text-white shadow-md transition hover:brightness-110 md:w-auto"
          >
            <WhatsAppIcon size={20} /> Pedir por WhatsApp
          </a>
          <p className="mt-3 text-sm text-carbon/50">70 ml • Larga duración</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
