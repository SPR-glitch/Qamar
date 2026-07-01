import { motion } from "framer-motion";
import { useRef, useState } from "react";

export function MusicPlayer() {
  const ref = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      a.play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.6, duration: 0.8 }}
      // className="fixed bottom-6 left-6 z-40"
      className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-40 scale-75 md:scale-100 origin-bottom-left"
    >
      <div className="glass-strong rounded-full pl-2 pr-5 py-2 flex items-center gap-3">
        <button
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="relative h-10 w-10 rounded-full flex items-center justify-center text-white"
          style={{ background: "linear-gradient(135deg, #8B5CF6, #6D28D9)" }}
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7L8 5z" />
            </svg>
          )}
        </button>
        <div className="flex items-center gap-2">
          <div className="flex items-end gap-[2px] h-4">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="w-[2px] bg-white/70 rounded-full"
                style={{
                  height: playing ? `${30 + ((i * 15) % 70)}%` : "20%",
                  animation: playing
                    ? `bar 1${i}00ms ease-in-out ${i * 120}ms infinite alternate`
                    : undefined,
                }}
              />
            ))}
          </div>
          {/* <div className="text-xs">
            <p className="text-white/90 font-medium leading-none">Moonlight</p>
            <p className="text-white/45 text-[10px] mt-1 leading-none">ambient · lofi</p>
          </div> */}
          <div className="text-xs">
            <p className="text-white/90 font-medium leading-none">FAV</p>
            <p className="text-white/45 text-[10px] mt-1 leading-none">SONG</p>
          </div>
        </div>
        <audio ref={ref} loop preload="none" src="/music/poison-tree.mp3" />
      </div>
      <style>{`
        @keyframes bar { from { height: 20%; } to { height: 90%; } }
      `}</style>
    </motion.div>
  );
}
