import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import portrait from "@/assets/qamar-portrait.jpg";

const words = [
  "Creative",
  "Dreamer",
  "Elegant",
  "Funny",
  "Calm",
  "Kind",
  "Ambitious",
];

export function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen flex items-center px-6 pt-32 pb-20 md:pt-40"
    >
      <motion.div
        style={{ opacity }}
        className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 md:grid-cols-2"
      >
        {/* text */}
        <div className="relative z-10 order-2 md:order-1">
          <motion.p
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display italic text-lg text-white/60"
          >
            Hello, I'm
          </motion.p>
          <div className="relative inline-block">
            <div className="relative inline-block">
              <motion.h1
                initial={{ opacity: 0, y: 30, filter: "blur(20px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 1.2,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-display text-7xl md:text-[9rem] leading-[0.95] text-gradient"
              >
                Qamar
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute font-display italic text-3xl md:text-4xl text-white/60"
                style={{
                  right: "-30px",
                  bottom: "-20px",
                }}
              >
                Attia
              </motion.p>
            </div>
          </div>

          <div className="mt-6 flex items-baseline gap-3 font-display text-3xl md:text-5xl">
            <span className="text-white/40 italic">a</span>
            <span className="relative h-[1.2em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[i]}
                  initial={{ y: "100%", opacity: 0, filter: "blur(8px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: "-100%", opacity: 0, filter: "blur(8px)" }}
                  transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                  className="inline-block"
                  style={{ color: "#8B5CF6" }}
                >
                  {words[i]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span className="text-white/40 italic">soul.</span>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="mt-8 max-w-md text-white/65 leading-relaxed"
          >
            Welcome to my little corner of the internet
            {/* — a quiet place stitched together with
            soft light, slow music, and a few of the things I love. */}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#about" variant="primary">
              About Me
            </MagneticButton>
            <MagneticButton href="#gallery" variant="ghost">
              Gallery
            </MagneticButton>
          </motion.div>
        </div>

        {/* portrait */}
        <motion.div
          style={{ y, scale }}
          initial={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 md:order-2 relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] glass-strong">
            <img
              src={portrait}
              alt="Qamar"
              width={896}
              height={1152}
              className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div
              className="absolute inset-0 mix-blend-overlay opacity-30 pointer-events-none"
              style={{
                background:
                  "linear-gradient(135deg, #8B5CF6 0%, transparent 50%, #18112E 100%)",
              }}
            />
            {/* signature */}
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <span className="font-display italic text-white/90 text-lg">
                — the moon
              </span>
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="1"
                opacity="0.7"
              >
                <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
              </svg>
            </div>
          </div>

          {/* floating decorative card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 hidden md:block glass rounded-2xl px-5 py-4"
          >
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6]" />
              <span className="text-xs uppercase tracking-[0.2em] text-white/70">
                in soft focus
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="h-8 w-px bg-gradient-to-b from-white/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}

function MagneticButton({
  href,
  children,
  variant,
}: {
  href: string;
  children: React.ReactNode;
  variant: "primary" | "ghost";
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        ref.current!.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
      className={`group relative inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-500 ${
        variant === "primary"
          ? "text-white shadow-[0_20px_60px_-20px_rgba(139,92,246,0.6)]"
          : "text-white/85"
      }`}
      style={
        variant === "primary"
          ? { background: "linear-gradient(135deg, #8B5CF6, #6D28D9)" }
          : {
              border: "1px solid rgba(255,255,255,0.18)",
              backdropFilter: "blur(12px)",
            }
      }
    >
      <span className="relative z-10">{children}</span>
      <svg
        className="relative z-10 transition-transform duration-500 group-hover:translate-x-1"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
      {variant === "primary" && (
        <span
          className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "linear-gradient(135deg, #A78BFA, #7C3AED)",
            boxShadow: "0 0 40px rgba(139,92,246,0.6)",
          }}
        />
      )}
    </a>
  );
}
