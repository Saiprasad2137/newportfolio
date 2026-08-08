import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Sparkles, Terminal } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';
import { AuroraBackground } from './AuroraBackground';
import { ParticleCanvas } from './ParticleCanvas';
import { CodeEditorWindow } from './CodeEditorWindow';

interface HeroProps {
  onOpenTerminal: () => void;
}

export function Hero({ onOpenTerminal }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Layers */}
      <AuroraBackground />
      <ParticleCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface/80 border border-blue-500/30 backdrop-blur-md shadow-lg shadow-blue-500/10 mb-6"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-medium text-slate-200">
            {developerInfo.status}
          </span>
          <span className="text-slate-600">|</span>
          <button
            onClick={onOpenTerminal}
            className="text-xs font-mono text-blue-400 hover:underline flex items-center gap-1"
          >
            <Terminal className="w-3 h-3" />
            Cmd+K
          </button>
        </motion.div>

        {/* Main Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-white mb-4"
        >
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-400">
            {developerInfo.name}
          </span>
        </motion.h1>

        {/* Role Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 text-gradient"
        >
          {developerInfo.role}
        </motion.div>

        {/* Tagline Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl text-slate-400 text-base sm:text-lg mb-8 leading-relaxed"
        >
          {developerInfo.tagline}
        </motion.p>

        {/* CTA Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          {/* View Projects Button */}
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-medium text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300 overflow-hidden"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles className="w-4 h-4 text-blue-200" />
            <span>View Projects</span>
            <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>

          {/* Download Resume Button */}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-surface/80 hover:bg-slate-800 border border-white/10 text-slate-200 hover:text-white font-medium text-sm backdrop-blur-md hover:border-blue-500/40 transition-all duration-300"
          >
            <FileText className="w-4 h-4 text-blue-400" />
            <span>Get Resume / Contact</span>
          </a>
        </motion.div>

        {/* Animated Code Window */}
        <div className="w-full max-w-2xl px-2">
          <CodeEditorWindow />
        </div>

      </div>
    </section>
  );
}
