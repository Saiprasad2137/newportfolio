import { motion } from 'framer-motion';
import { timelineData } from '../../data/timelineData';
import { Code2, Layers, Sparkles } from 'lucide-react';

export function CareerTimeline() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Code2': return <Code2 className="w-4 h-4 text-[#B4532A]" />;
      case 'Layers': return <Layers className="w-4 h-4 text-[#3F624D]" />;
      case 'Sparkles': return <Sparkles className="w-4 h-4 text-[#9B6A2F]" />;
      default: return <Code2 className="w-4 h-4 text-[#B4532A]" />;
    }
  };

  return (
    <section id="experience" aria-labelledby="experience-heading" className="py-8 sm:py-10 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
            Experience &amp; Journey
          </span>
          <h2
            id="experience-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
          >
            Academic &amp; Engineering Timeline
          </h2>
          <p className="mt-3 text-[#5C5147] text-sm sm:text-base">
            Chronological milestones across computer science coursework, summer training, and full-stack product builds.
          </p>
        </div>

        <div className="relative pl-6 border-l border-[#D4C5AF] space-y-6 max-w-4xl mx-auto">
          {timelineData.map((item, idx) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="relative group"
            >
              <div className="absolute -left-[29px] top-6 w-2.5 h-2.5 rounded-full bg-[#B4532A] ring-4 ring-[#F5EFE6]" aria-hidden="true" />

              <div className="glass-panel p-5 sm:p-6 rounded-2xl hover:border-[#B4532A]/50 transition-colors">
                <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1.5 rounded-lg bg-[#EDE4D5] border border-[#DDD1C0]">
                      {getIcon(item.icon)}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#9E4420]">
                      {item.year}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#EDE4D5] text-[#221D18] border border-[#DDD1C0]">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-base font-semibold text-[#221D18] mb-1.5">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {item.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#EDE4D5]/75 text-[#221D18] border border-[#DDD1C0]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
