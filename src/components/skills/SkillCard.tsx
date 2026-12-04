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
    const props = { className: 'w-4 h-4', style: { color: skill.color } };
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

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.2) }}
      whileHover={{ y: -2 }}
      className="glass-panel w-[104px] h-[104px] sm:w-28 sm:h-28 p-2.5 rounded-xl hover:border-[#B4532A]/60 transition-colors duration-200 relative group overflow-hidden flex flex-col items-center justify-center text-center gap-1.5"
    >
      <span
        className="w-1.5 h-1.5 rounded-full absolute top-2.5 right-2.5 opacity-85"
        style={{ backgroundColor: skill.color }}
      />

      <div className="p-1.5 rounded-lg bg-[#EDE4D5] border border-[#DDD1C0] shrink-0">
        {renderIcon(skill.iconName)}
      </div>

      <div className="flex flex-col items-center gap-0.5 min-w-0 w-full">
        <h4 className="text-[11px] font-bold leading-tight text-[#221D18] group-hover:text-[#9E4420] transition-colors line-clamp-2">
          {skill.name}
        </h4>
        <span className="text-[9px] font-mono leading-none text-[#7E7266]">
          {skill.category}
        </span>
      </div>
    </motion.div>
  );
}
