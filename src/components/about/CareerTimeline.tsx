import { motion } from 'framer-motion';
import { timelineData } from '../../data/timelineData';
import { Code2, Layers, Sparkles } from 'lucide-react';

export function CareerTimeline() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2': return <Code2 className="w-5 h-5 text-blue-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-purple-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-cyan-400" />;
      default: return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <div className="relative pl-6 border-l-2 border-slate-800 space-y-8 my-4">
      {timelineData.map((item, idx) => (
        <motion.div
          key={item.year}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.15 }}
          className="relative group"
        >
          {/* Animated Timeline Node Point */}
          <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-blue-500 group-hover:scale-125 group-hover:border-purple-400 transition-all duration-300 shadow-md shadow-blue-500/30" />

          {/* Timeline Card */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-blue-500/30 transition-colors">
            <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-surface-50 border border-white/5">
                  {getIcon(item.icon)}
                </span>
                <span className="font-mono text-sm font-bold text-blue-400">
                  {item.year}
                </span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20">
                {item.badge}
              </span>
            </div>

            <h4 className="text-base font-semibold text-white mb-2">
              {item.title}
            </h4>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3">
              {item.description}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {item.highlights.map((h, i) => (
                <span
                  key={i}
                  className="text-[11px] px-2 py-0.5 rounded bg-surface/80 text-slate-300 border border-white/5"
                >
                  ✓ {h}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
