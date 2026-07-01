import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#gallery", label: "Gallery" },
  { href: "#favorites", label: "Favorites" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const { scrollY } = useScroll();
  const blur = useTransform(scrollY, [0, 200], [12, 28]);
  const bg = useTransform(
    scrollY,
    [0, 200],
    ["rgba(24,17,46,0.2)", "rgba(24,17,46,0.55)"],
  );
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 rounded-full"
      style={{
        backdropFilter: useTransform(
          blur,
          (v) => `blur(${v}px) saturate(160%)`,
        ) as unknown as string,
        background: bg,
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 12px 40px -12px rgba(0,0,0,0.6)",
      }}
    >
      <div className="flex items-center justify-between px-5 py-3 md:px-7">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-lg tracking-wide"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="1.5"
          >
            <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
          </svg>
          <span>Qamar</span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group relative px-3 py-2 text-sm text-white/75 transition-colors hover:text-white"
              >
                {l.label}
                <span className="absolute bottom-1 left-3 right-3 h-px scale-x-0 bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex h-9 w-9 items-center justify-center rounded-full glass"
        >
          <div className="flex flex-col gap-1">
            <span
              className={`h-px w-4 bg-white transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-4 bg-white transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden flex flex-col gap-1 px-5 pb-4"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                onClick={() => setOpen(false)}
                href={l.href}
                className="block py-2 text-sm text-white/80"
              >
                {l.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </motion.nav>
  );
}
