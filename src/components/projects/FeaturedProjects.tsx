import { useState, useMemo } from 'react';
import { projectsData, type Project, type ProjectCategory } from '../../data/projectsData';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailModal } from './ProjectDetailModal';

type FilterTab = 'All' | ProjectCategory;

export function FeaturedProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  const filters: FilterTab[] = ['All', 'Full-Stack', 'E-Commerce', 'Systems / C++'];

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-8 sm:py-10 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
              Selected Work
            </span>
            <h2
              id="projects-heading"
              className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
            >
              Engineering Case Studies
            </h2>
            <p className="mt-3 text-[#5C5147] text-sm sm:text-base">
              Full-stack web platforms and algorithmic systems—click any card to inspect problem scope, architecture, and technical tradeoffs.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#B4532A] text-[#FBF8F3]'
                      : 'bg-[#FBF8F3] border border-[#DDD1C0] text-[#5C5147] hover:text-[#221D18]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid or Empty State */}
        {visibleProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#DDD1C0] bg-[#FBF8F3] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#221D18]">No projects in this category</p>
            <button
              type="button"
              onClick={() => setActiveFilter('All')}
              className="px-4 py-2 rounded-lg bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] text-xs font-medium transition-colors"
            >
              Show All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {visibleProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
