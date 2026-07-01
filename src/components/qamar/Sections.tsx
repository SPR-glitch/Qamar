import { Reveal, SectionHeader } from "./Reveal";
import { motion } from "framer-motion";
import { useState } from "react";

import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";

/* ABOUT ----------------------------------------------------------- */
const aboutFacts = [
  { label: "Age", value: "19" },
  { label: "Education", value: "Undergraduate Student" },
  { label: "Languages", value: "Arabic - English" },
  { label: "Hobbies", value: "Karate player" },
  { label: "Dream", value: "—" },
];

export function About() {
  return (
    <section id="about" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About"
          title="A little about me."
          kicker="A handful of soft truths and quiet details about the person behind these pages."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <Reveal className="lg:col-span-7">
            <div className="glass-strong rounded-[28px] p-8 md:p-12">
              <p className="font-display italic text-2xl md:text-3xl text-white/90 leading-snug">
                "The moon in human form"
              </p>
              <div className="mt-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
              <p className="mt-8 text-white/65 leading-relaxed">
                {"She has the calm of the moon and the strength of the stars, "}
                {
                  " with eyes that shimmer like pearls and a smile that brightens the universe."
                }
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.15}>
            <div className="glass rounded-[28px] p-2">
              <ul className="divide-y divide-white/5">
                {aboutFacts.map((f, i) => (
                  <li
                    key={f.label}
                    className="group grid grid-cols-3 items-center px-6 py-5 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                      0{i + 1}
                    </span>
                    <span className="font-display text-lg text-white">
                      {f.label}
                    </span>
                    <span className="text-right text-white/55">{f.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* EDUCATION ------------------------------------------------------- */
const timeline = [
  {
    year: "Chapter 01",
    title: "University",
    note: "Undergraduate Student — pursuing her dreams one step at a time.",
  },
  {
    year: "Chapter 02",
    title: "Interests",
    note: "Makeup, karate, traveling, and finding beauty in the little moments.",
  },
  {
    year: "Chapter 03",
    title: "Dream",
    note: "To leave a beautiful mark wherever life takes her.",
  },
];

export function Education() {
  return (
    <section id="education" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Chapters" title="The path so far." />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#8B5CF6]/40 to-transparent" />
          {timeline.map((t, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 ${i % 2 === 0 ? "" : "md:[direction:rtl]"}`}
              >
                <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                  <div className="h-3 w-3 rounded-full bg-[#8B5CF6] shadow-[0_0_24px_#8B5CF6]" />
                </div>
                <div
                  className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16 md:[direction:ltr]"}`}
                >
                  <span className="font-display italic text-white/55">
                    {t.year}
                  </span>
                  <h3 className="mt-2 font-display text-3xl text-white">
                    {t.title}
                  </h3>
                  <p className="mt-3 text-white/60 leading-relaxed">{t.note}</p>
                </div>
                <div />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FAVORITES ------------------------------------------------------- */
const favorites = [
  { name: "Coffee", icon: "☕", note: "warm cups, slow mornings" },
  { name: "Music", icon: "♪", note: "lofi and old piano" },
  { name: "Karate", icon: "⚜", note: "strength with grace" },
  { name: "Flowers", icon: "❀", note: "white peonies" },
  { name: "Photography", icon: "◉", note: "soft, grainy, dreamy" },
  { name: "Makeup", icon: "✧", note: "soft glam & elegant looks" },
  { name: "Movies", icon: "▶", note: "anything cinematic" },
  { name: "Books", icon: "🕮", note: "poetry, mostly" },
  { name: "Travel", icon: "✈", note: "quiet little towns" },
  { name: "Cats", icon: "ᨐ", note: "preferably sleepy ones" },
];

export function Favorites() {
  return (
    <section id="favorites" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Favorite Things"
          title="A few of her favorite things"
          kicker="Small joys, gathered in one place."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {favorites.map((f, i) => (
            <Reveal key={f.name} delay={(i % 4) * 0.08}>
              <div className="group relative h-full glass rounded-[24px] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(139,92,246,0.4)] hover:border-[#8B5CF6]/30">
                <div
                  className="absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 0%, rgba(139,92,246,0.25), transparent 70%)",
                  }}
                />
                <div className="relative z-10">
                  <div className="text-3xl text-[#8B5CF6] mb-6 font-display">
                    {f.icon}
                  </div>
                  <h3 className="font-display text-2xl text-white">{f.name}</h3>
                  <p className="mt-2 text-sm text-white/55">{f.note}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* GALLERY --------------------------------------------------------- */
const gallery = [
  { src: g4, alt: "Silk folds", h: "tall" },
  { src: g1, alt: "Coffee", h: "medium" },
  { src: g2, alt: "Peony", h: "medium" },
  { src: g7, alt: "Makeup", h: "tall" },
  { src: g5, alt: "Cat", h: "short" },
  { src: g6, alt: "Mountains at twilight", h: "short" },
  { src: g3, alt: "Open book", h: "medium" },
];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="gallery" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Gallery" title="Frames worth keeping." />

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 [column-fill:_balance]">
          {gallery.map((img, i) => (
            <Reveal key={i} delay={(i % 3) * 0.1}>
              <button
                onClick={() => setOpen(i)}
                className="group relative mb-5 block w-full overflow-hidden rounded-[20px] glass break-inside-avoid"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-auto object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#18112E]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between translate-y-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-display italic text-white">
                    {img.alt}
                  </span>
                  <span className="text-xs text-white/70">view ↗</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {open !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-6"
          style={{
            background: "rgba(5,5,5,0.85)",
            backdropFilter: "blur(28px) saturate(160%)",
          }}
        >
          <motion.img
            key={open}
            initial={{ scale: 0.94, opacity: 0, filter: "blur(20px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            src={gallery[open].src}
            alt={gallery[open].alt}
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain"
            style={{ boxShadow: "0 40px 120px -20px rgba(139,92,246,0.4)" }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute top-6 right-6 h-12 w-12 rounded-full glass-strong flex items-center justify-center text-white/80 hover:text-white"
          >
            ✕
          </button>
        </motion.div>
      )}
    </section>
  );
}

/* CONTACT --------------------------------------------------------- */
const contacts = [
  {
    label: "Instagram",
    value: "@qamarattia508",
    href: "https://www.instagram.com/qamarattia508/?__pwa=1#",
  },
  {
    label: "Sarhne",
    value: "Qamar Attia",
    href: "https://sarhne.sarahah.pro/115137544314265760871",
  },
  { label: "TikTok", value: "@—", href: "#" },
  { label: "LinkedIn", value: "—", href: "#" },
  // { label: "GitHub", value: "—", href: "#" },
  { label: "Email", value: "Qamar@—", href: "#" },
  { label: "Phone", value: "+— — —", href: "#" },
];

export function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32 md:py-44">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Stay in touch"
          title="Some connections are worth keeping."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts.map((c, i) => (
            <Reveal key={c.label} delay={(i % 2) * 0.08}>
              <a
                href={c.href}
                className="group flex items-center justify-between glass rounded-[22px] px-7 py-6 transition-all duration-500 hover:border-[#8B5CF6]/40 hover:translate-x-1"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-white/45">
                    {c.label}
                  </p>
                  <p className="mt-2 font-display text-2xl text-white">
                    {c.value}
                  </p>
                </div>
                <span className="text-[#8B5CF6] transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* FOOTER ---------------------------------------------------------- */
export function Footer() {
  return (
    <footer className="relative px-6 pt-20 pb-12">
      <div className="mx-auto max-w-7xl text-center">
        <div className="mx-auto mb-10 h-px w-32 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <svg
          className="mx-auto mb-6 opacity-70"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#8B5CF6"
          strokeWidth="1.2"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
        </svg>
        <p className="font-display italic text-lg text-white/70">
          Crafted just for the Moon
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-white/30">
          © Qamar
        </p>
      </div>
    </footer>
  );
}
