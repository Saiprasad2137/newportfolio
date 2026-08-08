import { motion } from 'framer-motion';
import type { Project } from '../../data/projectsData';
import { ExternalLink, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/40 transition-all duration-500 group flex flex-col justify-between"
    >
      <div>
        {/* MacBook / Browser Mockup Top Bar */}
        <div className="bg-surface/90 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          </div>

          {/* Browser Address Bar */}
          <div className="px-3 py-0.5 rounded-md bg-background/60 border border-white/5 font-mono text-[10px] text-slate-400 flex items-center gap-1">
            <span className="text-emerald-400">https://</span>
            <span>{project.id}.dev</span>
          </div>

          <span className="text-[10px] font-mono text-blue-400 px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20">
            {project.badge}
          </span>
        </div>

        {/* Video / Visual Mockup Canvas */}
        <div
          onClick={() => onSelect(project)}
          className={`relative w-full h-48 sm:h-56 bg-gradient-to-tr ${project.previewGradient} flex items-center justify-center cursor-pointer overflow-hidden group-hover:brightness-105 transition-all`}
        >
          {/* Mockup Display UI */}
          <div className="w-[85%] h-[85%] bg-slate-950/80 rounded-xl border border-white/15 p-4 flex flex-col justify-between backdrop-blur-md group-hover:scale-105 transition-transform duration-500 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-bold text-xs text-white flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                {project.title}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">v2026.1</span>
            </div>

            <p className="text-xs text-slate-300 line-clamp-2 my-auto font-mono">
              "{project.tagline}"
            </p>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[10px] text-blue-400 font-mono">
              <span>● Interactive Preview</span>
              <span className="flex items-center gap-1 text-slate-300 group-hover:text-white">
                <Eye className="w-3 h-3" /> Click to Expand
              </span>
            </div>
          </div>
        </div>

        {/* Card Content Body */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-slate-400 mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
            <strong className="text-white">Problem & Solution:</strong> {project.solution}
          </p>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface/80 text-blue-300 border border-white/5"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface/40 text-slate-400">
                +{project.techStack.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 gap-2">
        <button
          onClick={() => onSelect(project)}
          className="text-xs font-medium text-blue-400 hover:text-blue-300 flex items-center gap-1 transition-colors"
        >
          Case Study <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-surface-50 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            title="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/30 transition-colors"
            title="Live Demo"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
