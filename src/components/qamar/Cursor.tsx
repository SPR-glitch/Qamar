import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trail = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);

    const move = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
    };

    let raf = 0;
    const loop = () => {
      trail.current.x += (target.current.x - trail.current.x) * 0.12;
      trail.current.y += (target.current.y - trail.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${trail.current.x - 20}px, ${trail.current.y - 20}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const over = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest("a,button,[data-cursor]");
      if (ringRef.current) {
        ringRef.current.style.width = interactive ? "60px" : "40px";
        ringRef.current.style.height = interactive ? "60px" : "40px";
        ringRef.current.style.marginLeft = interactive ? "-10px" : "0";
        ringRef.current.style.marginTop = interactive ? "-10px" : "0";
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[90] h-10 w-10 rounded-full transition-[width,height,margin] duration-300"
        style={{
          border: "1px solid rgba(139, 92, 246, 0.5)",
          boxShadow:
            "0 0 24px rgba(139,92,246,0.4), inset 0 0 12px rgba(139,92,246,0.2)",
          mixBlendMode: "screen",
        }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[91] h-2 w-2 rounded-full bg-white"
        style={{ boxShadow: "0 0 12px #8B5CF6, 0 0 24px #8B5CF6" }}
      />
      <style>{`@media (pointer: fine) { body { cursor: none; } a, button { cursor: none; } }`}</style>
    </>
  );
}
