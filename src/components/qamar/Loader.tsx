import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export function Loader({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStage(1), 900);
    const t2 = setTimeout(() => setStage(2), 2200);
    const t3 = setTimeout(() => onDone(), 2900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <AnimatePresence>
      {stage < 2 && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{
            background:
              "radial-gradient(ellipse at center, #18112E 0%, #050505 100%)",
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="relative flex items-baseline">
            <motion.span
              className="font-display text-7xl md:text-9xl text-white"
              initial={{ opacity: 0, y: 20, filter: "blur(20px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              Q
            </motion.span>
            <AnimatePresence>
              {stage >= 1 && (
                <motion.span
                  className="font-display text-7xl md:text-9xl text-white overflow-hidden inline-block"
                  initial={{ width: 0, opacity: 0, filter: "blur(20px)" }}
                  animate={{ width: "auto", opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                >
                  amar
                </motion.span>
              )}
            </AnimatePresence>
            <motion.span
              className="font-display text-7xl md:text-9xl ml-1"
              style={{ color: "#8B5CF6" }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              .
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
