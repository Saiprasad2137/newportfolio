import { motion } from 'framer-motion';

export function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Aurora Glow Blob 1 */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-blue-600/20 to-indigo-600/20 blur-[120px]"
        animate={{
          x: [0, 50, -30, 0],
          y: [0, -40, 30, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Aurora Glow Blob 2 */}
      <motion.div
        className="absolute top-1/3 right-1/4 w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-purple-600/20 to-pink-600/15 blur-[120px]"
        animate={{
          x: [0, -60, 40, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Aurora Glow Blob 3 */}
      <motion.div
        className="absolute bottom-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-cyan-600/15 to-blue-600/15 blur-[140px]"
        animate={{
          x: [0, 40, -50, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 mask-radial-gradient"></div>
    </div>
  );
}
