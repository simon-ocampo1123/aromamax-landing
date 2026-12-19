import { motion, useReducedMotion } from "motion/react";
import { Home, Car } from "lucide-react";

const items = [
  {
    icon: Home, title: "Fresh Home", image: "/images/sandalwood.webp",
    alt: "Aromatizador AromaMax Sandalwood de 70 ml para el hogar", tint: "from-[#92400e]/55",
    text: "Sala, cocina, cortinas y textiles. Una brisa fina que perfuma sin saturar y deja tu hogar con sensación de limpio.",
  },
  {
    icon: Car, title: "Fresh Car", image: "/images/blue-flowers.webp",
    alt: "Aromatizador AromaMax Blue Flowers de 70 ml para vehículo", tint: "from-[#1e3a8a]/60",
    text: "Tapicería, alfombras y cabina. El mismo aroma premium, listo para acompañarte en cada trayecto.",
  },
];

export default function DualPurpose() {
  const reduce = useReducedMotion();
  return (
    <section id="hogar-auto" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
      <h2 className="text-center font-serif text-4xl font-semibold">Un aroma, dos espacios</h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-carbon/60">Hogar & Auto con un solo frasco de 70 ml.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {items.map(({ icon: Icon, title, image, alt, tint, text }, i) => (
          <motion.article key={title}
            initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay: i * 0.12 }}
            className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={image}
                alt={alt}
                width={1752}
                height={2336}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${tint} via-carbon/10 to-transparent`} />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-6 text-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/20 backdrop-blur">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <h3 className="font-serif text-3xl font-semibold">{title}</h3>
              </div>
            </div>
            <p className="p-6 text-carbon/70">{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
