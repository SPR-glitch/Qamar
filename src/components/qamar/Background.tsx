export function Background() {
  const stars = Array.from({ length: 40 });
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden grain">
      {/* base gradient */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, #24143D 0%, #18112E 40%, #050505 100%)",
        }}
      />
      {/* floating orbs */}
      <div
        className="animate-float-orb absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full opacity-50 blur-3xl"
        style={{
          background: "radial-gradient(circle, #8B5CF6 0%, transparent 70%)",
        }}
      />
      <div
        className="animate-float-orb absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full opacity-40 blur-3xl"
        style={{
          background: "radial-gradient(circle, #6D28D9 0%, transparent 70%)",
          animationDelay: "-7s",
        }}
      />
      <div
        className="animate-float-orb absolute -bottom-40 left-1/3 h-[600px] w-[600px] rounded-full opacity-30 blur-3xl"
        style={{
          background: "radial-gradient(circle, #A78BFA 0%, transparent 70%)",
          animationDelay: "-14s",
        }}
      />

      {/* stars */}
      {stars.map((_, i) => {
        const top = (i * 53) % 100;
        const left = (i * 37) % 100;
        const size = (i % 3) + 1;
        const delay = (i % 7) * 0.6;
        return (
          <div
            key={i}
            className="animate-twinkle absolute rounded-full bg-white"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: size,
              height: size,
              animationDelay: `${delay}s`,
              boxShadow: "0 0 6px rgba(255,255,255,0.6)",
            }}
          />
        );
      })}

      {/* tiny crescent moons */}
      <svg
        className="animate-twinkle absolute top-[18%] right-[12%] opacity-40"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D4D4DC"
        strokeWidth="1"
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
      <svg
        className="animate-twinkle absolute bottom-[24%] left-[8%] opacity-30"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D4D4DC"
        strokeWidth="1"
        style={{ animationDelay: "2s" }}
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
      <svg
        className="animate-twinkle absolute top-[60%] right-[30%] opacity-25"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#D4D4DC"
        strokeWidth="1"
        style={{ animationDelay: "3s" }}
      >
        <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
      </svg>
    </div>
  );
}
