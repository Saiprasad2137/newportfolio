import { motion } from 'framer-motion';
import { GitCommit, Star, Flame, Code2 } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

export function GithubActivity() {
  const stats = [
    { label: 'Total Contributions', value: '1,240+', icon: GitCommit, color: 'text-emerald-400' },
    { label: 'Public Repositories', value: '25+', icon: GithubIcon, color: 'text-blue-400' },
    { label: 'Current Coding Streak', value: '142 Days', icon: Flame, color: 'text-amber-400' },
    { label: 'GitHub Stars Earned', value: '500+', icon: Star, color: 'text-purple-400' },
  ];

  const languages = [
    { name: 'TypeScript', percent: 45, color: '#3178C6' },
    { name: 'JavaScript / React', percent: 30, color: '#F7DF1E' },
    { name: 'HTML / Tailwind / Blade', percent: 15, color: '#06B6D4' },
    { name: 'PHP / C++ / Python', percent: 10, color: '#777BB4' },
  ];

  return (
    <section id="github" className="py-24 relative bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mb-3"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>04 // METRICS & STACK BREAKDOWN</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight"
          >
            Developer <span className="text-gradient">Metrics & Code Distribution</span>
          </motion.h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base">
            Repository stats, development streak, and primary programming language breakdown.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-slate-400">{item.label}</span>
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">
                  {item.value}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Language Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10"
        >
          <h3 className="text-sm font-bold text-white font-mono mb-4 flex items-center gap-2">
            <Code2 className="w-4 h-4 text-blue-400" />
            Primary Code Base Languages Breakdown
          </h3>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full overflow-hidden flex bg-slate-900 mb-4 border border-white/5">
            {languages.map((lang) => (
              <div
                key={lang.name}
                style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}
                className="h-full"
                title={`${lang.name}: ${lang.percent}%`}
              />
            ))}
          </div>

          {/* Legend Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
            {languages.map((lang) => (
              <div key={lang.name} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full shrink-0"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="text-slate-300 truncate">{lang.name}</span>
                <span className="text-slate-500 font-bold ml-auto">{lang.percent}%</span>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
