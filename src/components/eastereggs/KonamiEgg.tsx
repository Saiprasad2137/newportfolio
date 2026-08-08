import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKonamiCode } from '../../hooks/useKonamiCode';
import confetti from 'canvas-confetti';
import { Trophy, X } from 'lucide-react';

export function KonamiEgg() {
  const [unlocked, setUnlocked] = useState(false);

  useKonamiCode(() => {
    setUnlocked(true);
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.5 },
    });
  });

  if (!unlocked) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setUnlocked(false)}
          className="fixed inset-0 bg-background/80 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative glass-panel-glow p-8 rounded-3xl max-w-md w-full text-center z-10 border border-amber-500/40 space-y-4 shadow-2xl"
        >
          <button
            onClick={() => setUnlocked(false)}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-surface-50 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-400">
            <Trophy className="w-8 h-8 animate-bounce" />
          </div>

          <h3 className="text-2xl font-extrabold text-white">
            Konami Code Unlocked! 🎮
          </h3>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
            You found the secret developer cheat code! You have unlocked 99 extra lives and unlimited clean code points.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setUnlocked(false)}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20"
            >
              Continue Exploring Developer OS
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
