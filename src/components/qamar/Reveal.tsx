import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const v: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(12px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Reveal({
  children,
  delay = 0,
  className = "",
  as: As = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: any;
}) {
  const Component = motion(As);
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={v}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  kicker,
}: {
  eyebrow: string;
  title: string;
  kicker?: string;
}) {
  return (
    <div className="mb-16 md:mb-24">
      <Reveal>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.35em] text-white/50">
          <span className="h-px w-8 bg-gradient-to-r from-[#8B5CF6] to-transparent" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-5 font-display text-5xl md:text-7xl leading-[1] text-gradient max-w-3xl">
          {title}
        </h2>
      </Reveal>
      {kicker && (
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl text-white/60 leading-relaxed">
            {kicker}
          </p>
        </Reveal>
      )}
    </div>
  );
}
