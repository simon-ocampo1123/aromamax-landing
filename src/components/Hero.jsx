import { motion, useReducedMotion } from "motion/react";
import AromaRingCarousel from "./AromaRingCarousel";

export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="inicio" className="botanical relative overflow-x-hidden pb-10 pt-8 md:pt-12">
      <div className="relative z-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }} className="mx-auto max-w-3xl px-5 text-center"
        >
          <h1 className="font-serif text-5xl font-semibold leading-tight md:text-6xl">
            Aromas que abrazan <span className="block">tu tranquilidad</span>
          </h1>
          <p className="mt-4 text-lg text-carbon/65">
            Esencias exclusivas de 70 ml • Ideales para hogar y vehículo.
          </p>
        </motion.div>
        <div id="aromas" className="mt-10 scroll-mt-20 md:mt-14">
          <AromaRingCarousel />
        </div>
      </div>
    </section>
  );
}
