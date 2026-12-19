import { motion, useReducedMotion } from "motion/react";
import { SprayCan, FlaskConical, Timer } from "lucide-react";

const items = [
  { icon: SprayCan, title: "Gatillo ergonómico de brisa fina", text: "Una nebulización suave y uniforme, cómoda en cada uso." },
  { icon: FlaskConical, title: "Envase verde de 70 ml", text: "El vidrio verde translúcido protege la esencia y conserva su fragancia." },
  { icon: Timer, title: "Fijación de larga duración", text: "Un aroma que se mantiene en el ambiente durante horas." },
];

export default function Benefits() {
  const reduce = useReducedMotion();
  return (
    <section id="beneficios" className="scroll-mt-20 bg-white/60 py-20">
      <h2 className="sr-only">Beneficios de los aromatizadores AromaMax</h2>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-3">
        {items.map(({ icon: Icon, title, text }, i) => (
          <motion.div key={title}
            initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
            className="text-center"
          >
            <Icon className="mx-auto text-sage" size={40} strokeWidth={1.1} />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-carbon/65">{text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
