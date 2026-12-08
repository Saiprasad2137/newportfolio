import { motion } from 'framer-motion';
import type { Project } from '../../data/projectsData';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { GithubIcon } from '../common/BrandIcons';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const displayRoute = project.liveUrl
    ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `case-study/${project.id}`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="glass-panel rounded-2xl overflow-hidden hover:border-[#B4532A]/60 transition-all duration-300 group flex flex-col justify-between"
    >
      <div>
        {/* Browser Mockup Top Bar */}
        <div className="bg-[#EDE4D5] px-4 py-3 border-b border-[#DDD1C0] flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#B4532A]/75" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#9B6A2F]/75" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#3F624D]/75" />
          </div>

          <div className="px-2.5 py-0.5 rounded-md bg-[#FBF8F3] border border-[#DDD1C0] font-mono text-[10px] text-[#5C5147] truncate max-w-[170px]">
            {displayRoute}
          </div>

          <span className="text-[10px] font-mono text-[#9E4420] px-2 py-0.5 rounded bg-[#B4532A]/10 border border-[#B4532A]/25 shrink-0">
            {project.badge}
          </span>
        </div>

        {/* Visual UI Preview Canvas */}
        <button
          type="button"
          onClick={() => onSelect(project)}
          aria-label={`Open case study for ${project.title}`}
          className={`relative w-full h-52 sm:h-56 ${
            project.screenshotUrl
              ? 'bg-[#F5EFE6] border-b border-[#DDD1C0]'
              : `bg-gradient-to-tr ${project.previewGradient}`
          } flex items-center justify-center cursor-pointer overflow-hidden group-hover:brightness-[1.02] transition-all text-left`}
        >
          <ProjectPreviewMockup project={project} />
        </button>

        {/* Card Content Body */}
        <div className="p-6 space-y-4">
          <div>
            <h3 className="text-xl font-bold text-[#221D18] group-hover:text-[#9E4420] transition-colors">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-[#7E7266] mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#5C5147] leading-relaxed line-clamp-3">
            <strong className="text-[#221D18]">Problem &amp; Solution:</strong> {project.solution}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#EDE4D5] text-[#221D18] border border-[#DDD1C0]"
              >
                {tech}
              </span>
            ))}
            {project.techStack.length > 4 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5EFE6] text-[#7E7266] border border-[#DDD1C0]">
                +{project.techStack.length - 4} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-6 py-4 flex items-center justify-between border-t border-[#DDD1C0] bg-[#FBF8F3] gap-2">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="text-xs font-semibold text-[#9E4420] hover:text-[#B4532A] flex items-center gap-1 transition-colors"
        >
          Case Study <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-[#EDE4D5] hover:bg-[#E5D9C6] text-[#221D18] border border-[#DDD1C0] transition-colors"
            title="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-[#B4532A]/15 hover:bg-[#B4532A] text-[#9E4420] hover:text-[#FBF8F3] border border-[#B4532A]/30 transition-colors"
              title="Live Demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
