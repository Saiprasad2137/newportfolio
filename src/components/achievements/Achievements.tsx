import { motion } from 'framer-motion';
import { achievementsData } from '../../data/achievementsData';
import { Trophy, Award, CheckCircle2, Zap, Lightbulb } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

export function Achievements() {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Trophy': return <Trophy className="w-5 h-5 text-[#9B6A2F]" />;
      case 'Award': return <Award className="w-5 h-5 text-[#B4532A]" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-5 h-5 text-[#3F624D]" />;
      case 'Zap': return <Zap className="w-5 h-5 text-[#9B6A2F]" />;
      case 'Github': return <GithubIcon className="w-5 h-5 text-[#221D18]" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-[#B4532A]" />;
      default: return <Award className="w-5 h-5 text-[#B4532A]" />;
    }
  };

  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="py-8 sm:py-10 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
            Credentials &amp; Recognition
          </span>
          <h2
            id="achievements-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
          >
            Certifications &amp; Technical Badges
          </h2>
          <p className="mt-3 text-[#5C5147] text-sm sm:text-base">
            Verified technical certifications across cloud AI, relational and distributed databases, and algorithms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="glass-panel p-6 rounded-2xl hover:border-[#B4532A]/50 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#EDE4D5] border border-[#DDD1C0]">
                    {getIcon(item.iconName)}
                  </div>
                  <div className="flex items-center gap-2">
                    {item.metric && (
                      <span className="text-[11px] font-mono font-medium text-[#9E4420] bg-[#B4532A]/10 px-2.5 py-0.5 rounded-md border border-[#B4532A]/25">
                        {item.metric}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-[#7E7266]">
                      {item.date}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-mono text-[#7E7266] block mb-1">
                  {item.category}
                </span>

                <h3 className="text-base font-bold text-[#221D18] mb-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#DDD1C0] flex items-center justify-between font-mono text-[11px] text-[#5C5147]">
                <span>Issuer Credential</span>
                <span className="text-[#2F4E3C] font-semibold">✓ {item.badge}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
