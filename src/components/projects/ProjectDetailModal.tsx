import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '../../data/projectsData';
import { X, ExternalLink, CheckCircle2, AlertTriangle, Lightbulb, Cpu } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 bg-[#221D18]/65 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl max-h-[90vh] glass-panel-glow rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
        >
          <div className="flex items-center justify-between px-6 py-4 bg-[#EDE4D5] border-b border-[#DDD1C0]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-md bg-[#B4532A]/15 text-[#9E4420] border border-[#B4532A]/30 shrink-0">
                {project.badge}
              </span>
              <h3 id="project-modal-title" className="text-lg font-bold text-[#221D18] truncate">
                {project.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="p-2 rounded-lg hover:bg-[#E5D9C6] text-[#5C5147] hover:text-[#221D18] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto bg-[#FBF8F3]">
            <div
              className={`w-full rounded-xl flex items-center justify-center relative overflow-hidden border border-[#DDD1C0] ${
                project.screenshotUrl
                  ? 'h-72 sm:h-96 bg-[#F5EFE6]'
                  : `h-56 sm:h-64 bg-gradient-to-r ${project.previewGradient} p-4`
              }`}
            >
              <ProjectPreviewMockup project={project} compact={false} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-xl border border-[#B4532A]/25 bg-[#B4532A]/5">
                <div className="flex items-center gap-2 text-[#9E4420] font-semibold text-sm mb-2">
                  <AlertTriangle className="w-4 h-4" />
                  Problem Scope
                </div>
                <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="p-5 rounded-xl border border-[#3F624D]/25 bg-[#3F624D]/5">
                <div className="flex items-center gap-2 text-[#2F4E3C] font-semibold text-sm mb-2">
                  <Lightbulb className="w-4 h-4" />
                  Architecture &amp; Solution
                </div>
                <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#221D18] mb-3">Key Implementation Highlights</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F5EFE6] border border-[#DDD1C0] text-xs text-[#221D18]">
                    <CheckCircle2 className="w-4 h-4 text-[#3F624D] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-[#DDD1C0] bg-[#EDE4D5]/55">
              <h4 className="text-sm font-semibold text-[#221D18] mb-2 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#B4532A]" />
                Engineering Tradeoffs &amp; Challenges
              </h4>
              <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed">
                {project.challenges}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-mono text-[#7E7266] uppercase tracking-wider mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2.5 py-1 rounded-md bg-[#EDE4D5] border border-[#DDD1C0] text-xs font-mono text-[#221D18]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#DDD1C0] flex flex-wrap items-center justify-between gap-4">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EDE4D5] hover:bg-[#E5D9C6] border border-[#DDD1C0] text-[#221D18] font-medium text-xs transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                Source Repository
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] font-medium text-xs transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Launch Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
