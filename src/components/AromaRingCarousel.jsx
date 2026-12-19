import { useCallback, useRef, useState } from "react";
import {
  AnimatePresence, motion, animate, useAnimationFrame, useMotionTemplate, useMotionValue,
  useMotionValueEvent, useReducedMotion, useTransform,
} from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { aromas, DEFAULT_INDEX } from "../data/aromas";
import AromaDetailPanel from "./AromaDetailPanel";
import AromaModal from "./AromaModal";
import useMediaQuery from "./useMediaQuery";

const N = aromas.length;
const STEP = 360 / N; // 72° entre tarjetas
const SPIN_DEG_PER_SEC = 10; // auto-giro continuo
const PERSPECTIVE = 1200;
const MAX_BLUR = 9; // px en la parte trasera
const MIN_OPACITY = 0.3;

const CONFIG = {
  desktop: { radius: 380, w: 270, h: 400 },
  mobile: { radius: 240, w: 190, h: 290 },
};

const mod = (v, n) => ((v % n) + n) % n;
// Ángulo relativo al frente en (-180, 180]
const toFront = (deg) => {
  const a = mod(deg, 360);
  return a > 180 ? a - 360 : a;
};

function Card({ aroma, index, rot, cfg, reduce, onSelect, onHoverStart, onHoverEnd }) {
  const baseAngle = index * STEP;
  // depth: 0 al frente, 1 atrás (a partir de cos del ángulo relativo)
  const depth = useTransform(rot, (r) => (1 - Math.cos(((baseAngle + r) * Math.PI) / 180)) / 2);
  const filter = useTransform(depth, (t) => (reduce ? "none" : `blur(${(t * MAX_BLUR).toFixed(2)}px)`));
  const opacity = useTransform(depth, (t) => 1 - t * (1 - MIN_OPACITY));
  const zIndex = useTransform(depth, (t) => Math.round((1 - t) * 100));

  return (
    <motion.div
      role="button" tabIndex={0} aria-label={`Seleccionar ${aroma.name}`}
      onClick={() => onSelect(index)}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onSelect(index)}
      style={{
        position: "absolute", top: 0, left: "50%", marginLeft: -cfg.w / 2, width: cfg.w, height: cfg.h,
        transform: `rotateY(${baseAngle}deg) translateZ(${cfg.radius}px)`,
        filter, opacity, zIndex, backgroundColor: aroma.bg,
      }}
      className="flex cursor-pointer select-none flex-col items-center justify-between overflow-hidden rounded-2xl border-4 border-white/80 shadow-[0_18px_40px_rgba(17,24,39,0.14)] outline-none focus-visible:ring-2 focus-visible:ring-sage"
    >
      <img src={aroma.image} alt={`Aromatizador ${aroma.name}`} draggable={false}
        className="h-[84%] w-full object-contain p-2 drop-shadow-[0_10px_14px_rgba(17,24,39,0.28)] pointer-events-none" />
      <span className="pb-4 text-base text-carbon/80">{aroma.name}</span>
    </motion.div>
  );
}

export default function AromaRingCarousel() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const cfg = isDesktop ? CONFIG.desktop : CONFIG.mobile;
  const degPerPx = 180 / (Math.PI * cfg.radius); // 1:1 con el frente del cilindro

  // rotateY del escenario (grados, ilimitado). El frente es el índice i cuando rot = -i*72
  const rot = useMotionValue(-DEFAULT_INDEX * STEP);
  const speed = useMotionValue(1); // factor del auto-giro (se pausa/reanuda suavemente)
  const anim = useRef(null);
  const busy = useRef(false);
  const dragging = useRef(false);
  const modalOpen = useRef(false);
  const hoverCount = useRef(0);
  const [selected, setSelected] = useState(null);

  const [active, setActive] = useState(DEFAULT_INDEX);
  useMotionValueEvent(rot, "change", (r) => setActive(mod(Math.round(-r / STEP), N)));

  // Auto-giro continuo: gira hacia la derecha a velocidad constante
  useAnimationFrame((_, delta) => {
    if (reduce || busy.current || dragging.current || modalOpen.current) return;
    const s = speed.get();
    if (s > 0.001) rot.set(rot.get() + SPIN_DEG_PER_SEC * s * (Math.min(delta, 50) / 1000));
  });

  const pause = () => animate(speed, 0, { duration: 0.5 });
  const resume = () => animate(speed, 1, { duration: 1.2, ease: "easeOut" });

  const handleCardHoverStart = useCallback(() => {
    hoverCount.current += 1;
    pause();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleCardHoverEnd = useCallback(() => {
    hoverCount.current = Math.max(0, hoverCount.current - 1);
    if (hoverCount.current === 0 && !dragging.current && !modalOpen.current) resume();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const run = useCallback((target, options) => {
    anim.current?.stop();
    busy.current = true;
    anim.current = animate(rot, target, {
      ...options,
      onComplete: () => { busy.current = false; },
      onStop: () => { busy.current = false; },
    });
  }, [rot]);

  // Trae el aroma i al frente por el camino más corto
  const goTo = useCallback((i) => {
    if (dragging.current) return;
    const target = rot.get() - toFront(i * STEP + rot.get());
    run(target, reduce ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 24 });
  }, [rot, run, reduce]);

  // Modal de detalle: clic en un frasco → abre; el auto-giro se pausa mientras está abierto
  const openModal = useCallback((i) => {
    if (dragging.current) return;
    modalOpen.current = true;
    pause();
    setSelected(i);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const closeModal = useCallback(() => {
    modalOpen.current = false;
    setSelected(null);
    resume();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const height = cfg.h + 70;

  return (
    <div className="relative">
      {/* Halo radial que transiciona al color pastel del aroma activo */}
      <motion.div
        aria-hidden
        animate={{ backgroundColor: aromas[active].bg }}
        transition={{ duration: reduce ? 0 : 0.8, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-[-6%] h-[780px] w-[1100px] max-w-[170vw] -translate-x-1/2 opacity-90 blur-2xl"
        style={{
          WebkitMaskImage: "radial-gradient(closest-side, #000 25%, transparent 100%)",
          maskImage: "radial-gradient(closest-side, #000 25%, transparent 100%)",
        }}
      />

      <div className="relative overflow-x-hidden">
        <motion.div
          onPanStart={() => { anim.current?.stop(); busy.current = false; dragging.current = true; pause(); }}
          onPan={(_, info) => rot.set(rot.get() + info.delta.x * degPerPx)}
          onPanEnd={(_, info) => {
            const v = info.velocity.x * degPerPx; // grados/s
            busy.current = true;
            anim.current = animate(rot, rot.get(), {
              type: "inertia", velocity: v, power: 0.9, timeConstant: 450, restDelta: 0.3,
              onComplete: () => { busy.current = false; },
            });
            setTimeout(() => { dragging.current = false; }, 50);
            if (hoverCount.current === 0 && !modalOpen.current) resume();
          }}
          className="relative mx-auto w-full cursor-grab active:cursor-grabbing"
          style={{ height, perspective: PERSPECTIVE, touchAction: "pan-y" }}
        >
          <CylinderStage rot={rot} radius={cfg.radius}>
            {aromas.map((a, i) => (
              <Card
                key={a.id}
                aroma={a}
                index={i}
                rot={rot}
                cfg={cfg}
                reduce={reduce}
                onSelect={openModal}
                onHoverStart={handleCardHoverStart}
                onHoverEnd={handleCardHoverEnd}
              />
            ))}
          </CylinderStage>
        </motion.div>
      </div>

      {/* Flechas + dots */}
      <div className="relative z-20 mt-1 flex items-center justify-center gap-4">
        <button onClick={() => goTo(active - 1)} aria-label="Anterior"
          className="text-carbon/50 transition hover:text-carbon"><ChevronLeft /></button>
        <div className="flex items-center gap-2">
          {aromas.map((a, i) => (
            <button key={a.id} onClick={() => goTo(i)} aria-label={`Ir a ${a.name}`}
              className={`rounded-full transition-all ${i === active ? "h-3 w-3 bg-carbon/70" : "h-2 w-2 bg-carbon/20"}`} />
          ))}
        </div>
        <button onClick={() => goTo(active + 1)} aria-label="Siguiente"
          className="text-carbon/50 transition hover:text-carbon"><ChevronRight /></button>
      </div>

      <AromaDetailPanel aroma={aromas[active]} />

      <AnimatePresence>
        {selected !== null && <AromaModal key="aroma-modal" aroma={aromas[selected]} onClose={closeModal} />}
      </AnimatePresence>
    </div>
  );
}

// Escenario 3D: se aleja radius en Z para que la tarjeta frontal quede a escala normal
function CylinderStage({ rot, radius, children }) {
  const transform = useMotionTemplate`translateZ(${-radius}px) rotateY(${rot}deg)`;
  return (
    <motion.div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform }}>
      {children}
    </motion.div>
  );
}
