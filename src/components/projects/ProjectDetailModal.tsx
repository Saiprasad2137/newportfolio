import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projectsData';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, Sparkles, Cpu } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl max-h-[90vh] glass-panel-glow rounded-3xl overflow-hidden border border-white/15 shadow-2xl z-10 flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 bg-surface/90 border-b border-white/10">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
                {project.badge}
              </span>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-surface-50 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content Scroll Area */}
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto custom-scrollbar">
            
            {/* Visual Hero Banner */}
            <div className={`w-full h-48 sm:h-64 rounded-2xl bg-gradient-to-r ${project.previewGradient} flex items-center justify-center relative overflow-hidden shadow-inner p-6`}>
              <div className="text-center space-y-2 relative z-10 bg-slate-950/70 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-w-xl">
                <h4 className="text-2xl font-black text-white">{project.title}</h4>
                <p className="text-xs sm:text-sm text-slate-300 font-mono">{project.tagline}</p>
              </div>
            </div>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Problem */}
              <div className="glass-panel p-5 rounded-2xl border border-rose-500/20 bg-rose-950/10">
                <div className="flex items-center gap-2 text-rose-400 font-bold text-sm mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  The Problem
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.problem}
                </p>
              </div>

              {/* Solution */}
              <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 bg-emerald-950/10">
                <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm mb-2">
                  <Lightbulb className="w-4 h-4" />
                  The Solution
                </div>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            {/* Features List */}
            <div>
              <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Key Features
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-surface/50 border border-white/5 text-xs text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Challenges */}
            <div className="glass-panel p-5 rounded-2xl border border-purple-500/20">
              <h4 className="text-sm font-bold text-purple-300 mb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-purple-400" />
                Engineering Challenges & Technical Solutions
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono">
                {project.challenges}
              </p>
            </div>

            {/* Tech Stack Badges */}
            <div>
              <h4 className="text-xs font-mono text-slate-400 mb-2">TECH STACK ARCHITECTURE</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-3 py-1 rounded-lg bg-surface-50 border border-white/10 text-xs font-mono text-blue-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-surface-50 hover:bg-slate-800 border border-white/10 text-white font-medium text-xs transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                Source Repository
              </a>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium text-xs shadow-lg shadow-blue-500/25 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                Launch Live Demo
              </a>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
