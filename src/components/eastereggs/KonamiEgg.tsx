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
          className="fixed inset-0 bg-[#221D18]/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="relative glass-panel-glow p-8 rounded-3xl max-w-md w-full text-center z-10 border border-[#C6B59E] space-y-4 shadow-2xl"
        >
          <button
            onClick={() => setUnlocked(false)}
            className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#EDE4D5] text-[#5C5147] hover:text-[#221D18]"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-16 h-16 rounded-full bg-[#9B6A2F]/15 border border-[#9B6A2F]/35 flex items-center justify-center mx-auto text-[#9B6A2F]">
            <Trophy className="w-8 h-8 animate-bounce" />
          </div>

          <h3 className="text-2xl font-extrabold text-[#221D18]">
            Konami Code Unlocked! 🎉
          </h3>

          <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed font-mono">
            You found the secret developer cheat code! Thanks for exploring the portfolio.
          </p>

          <div className="pt-2">
            <button
              onClick={() => setUnlocked(false)}
              className="px-6 py-2.5 rounded-xl bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] font-bold text-xs"
            >
              Continue Exploring
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
