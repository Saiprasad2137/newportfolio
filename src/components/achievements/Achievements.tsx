import { motion } from 'framer-motion';
import { achievementsData } from '../../data/achievementsData';
import { Trophy, Award, CheckCircle2, Zap, Lightbulb, Sparkles } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

export function Achievements() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Trophy': return <Trophy className="w-6 h-6 text-amber-400" />;
      case 'Award': return <Award className="w-6 h-6 text-blue-400" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-emerald-400" />;
      case 'Zap': return <Zap className="w-6 h-6 text-purple-400" />;
      case 'Github': return <GithubIcon className="w-6 h-6 text-rose-400" />;
      case 'Lightbulb': return <Lightbulb className="w-6 h-6 text-indigo-400" />;
      default: return <Award className="w-6 h-6 text-blue-400" />;
    }
  };

  return (
    <section id="achievements" className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono mb-3"
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>05 // HONORS & RECOGNITION</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Achievements & <span className="text-gradient-gold">Certifications</span>
          </motion.h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Academic distinction, hackathon victories, certifications, and technical milestones.
          </p>
        </div>

        {/* Glass Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass-panel p-6 rounded-3xl border border-white/10 hover:border-amber-500/40 transition-all duration-300 relative group overflow-hidden flex flex-col justify-between"
            >
              {/* Card Header */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-surface-50 border border-white/10 group-hover:scale-110 transition-transform">
                    {getIcon(item.iconName)}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.metric && (
                      <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                        {item.metric}
                      </span>
                    )}
                    <span className="text-[10px] font-mono text-slate-400">
                      {item.date}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-mono text-blue-400 block mb-1">
                  {item.category}
                </span>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              {/* Card Footer Badge */}
              <div className="pt-3 border-t border-white/5 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" /> Verified Record
                </span>
                <span className="text-emerald-400 font-bold">✓ {item.badge}</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
