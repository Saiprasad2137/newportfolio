import { motion } from 'framer-motion';
import type { Skill } from '../../data/skillsData';
import { 
  Atom, FileCode, Globe, Palette, Sparkles, Layout, 
  Server, Cpu, Network, Terminal, Database, Table, 
  Zap, Flame, GitBranch, Box, Cloud, Send, Bot 
} from 'lucide-react';

interface SkillCardProps {
  skill: Skill;
  index: number;
}

export function SkillCard({ skill, index }: SkillCardProps) {
  const renderIcon = (name: string) => {
    const props = { className: 'w-6 h-6', style: { color: skill.color } };
    switch (name) {
      case 'Atom': return <Atom {...props} />;
      case 'FileCode': return <FileCode {...props} />;
      case 'Globe': return <Globe {...props} />;
      case 'Palette': return <Palette {...props} />;
      case 'Sparkles': return <Sparkles {...props} />;
      case 'Layout': return <Layout {...props} />;
      case 'Server': return <Server {...props} />;
      case 'Cpu': return <Cpu {...props} />;
      case 'Network': return <Network {...props} />;
      case 'Terminal': return <Terminal {...props} />;
      case 'Database': return <Database {...props} />;
      case 'Table': return <Table {...props} />;
      case 'Zap': return <Zap {...props} />;
      case 'Flame': return <Flame {...props} />;
      case 'GitBranch': return <GitBranch {...props} />;
      case 'Box': return <Box {...props} />;
      case 'Cloud': return <Cloud {...props} />;
      case 'Send': return <Send {...props} />;
      case 'Bot': return <Bot {...props} />;
      default: return <Atom {...props} />;
    }
  };

  // Convert level score into block bar indicator (e.g., 90% -> 9/10 blocks)
  const totalBlocks = 10;
  const filledBlocks = Math.round((skill.level / 100) * totalBlocks);
  const blockString = '█'.repeat(filledBlocks) + '░'.repeat(totalBlocks - filledBlocks);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-blue-500/40 transition-all duration-300 relative group overflow-hidden"
    >
      {/* Background Subtle Radial Glow */}
      <div 
        className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none"
        style={{ backgroundColor: skill.color }}
      />

      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-surface-50 border border-white/5 group-hover:scale-110 transition-transform">
            {renderIcon(skill.iconName)}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white group-hover:text-blue-300 transition-colors">
              {skill.name}
            </h4>
            <span className="text-[11px] font-mono text-slate-400">
              {skill.category}
            </span>
          </div>
        </div>

        <span className="font-mono text-xs font-bold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
          {skill.level}%
        </span>
      </div>

      <p className="text-xs text-slate-400 mb-4 line-clamp-2 min-h-[32px]">
        {skill.description}
      </p>

      {/* Cyberpunk Block Rating Bar */}
      <div className="space-y-1.5 font-mono">
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>PROFICIENCY</span>
          <span style={{ color: skill.color }}>{filledBlocks}/10</span>
        </div>
        <div className="text-xs tracking-widest overflow-hidden text-ellipsis whitespace-nowrap" style={{ color: skill.color }}>
          {blockString}
        </div>
      </div>
    </motion.div>
  );
}
