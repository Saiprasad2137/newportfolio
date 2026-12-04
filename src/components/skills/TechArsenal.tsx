import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillsData } from '../../data/skillsData';
import { SkillCard } from './SkillCard';
import { Code2, Server, Database, Wrench, Layers, Search, X } from 'lucide-react';

type SkillCategory = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Tools';

export function TechArsenal() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [query, setQuery] = useState('');

  const categories: { name: SkillCategory; icon: typeof Layers }[] = [
    { name: 'All', icon: Layers },
    { name: 'Frontend', icon: Code2 },
    { name: 'Backend', icon: Server },
    { name: 'Database', icon: Database },
    { name: 'Tools', icon: Wrench },
  ];

  const filteredSkills = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return skillsData.filter((skill) => {
      const matchesCategory = activeCategory === 'All' || skill.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      return (
        skill.name.toLowerCase().includes(normalizedQuery) ||
        skill.description.toLowerCase().includes(normalizedQuery) ||
        skill.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeCategory, query]);

  const resetFilters = () => {
    setActiveCategory('All');
    setQuery('');
  };

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-8 sm:py-10 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7">
          <span className="text-xs font-mono uppercase tracking-widest text-[#9E4420]">
            Technical Stack
          </span>
          <h2
            id="skills-heading"
            className="mt-2 text-3xl sm:text-4xl font-bold text-[#221D18] tracking-[-0.02em]"
          >
            Core Technologies &amp; Engineering Capabilities
          </h2>
          <p className="mt-3 text-[#5C5147] text-sm sm:text-base">
            Production tools, languages, and frameworks used across full-stack web applications and algorithmic systems.
          </p>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 mb-7">
          <div className="flex flex-wrap items-center justify-center gap-1.5" role="tablist" aria-label="Filter skills by category">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`relative px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors flex items-center gap-1 ${
                    isActive
                      ? 'text-[#FBF8F3]'
                      : 'text-[#5C5147] hover:text-[#221D18] bg-[#FBF8F3] border border-[#DDD1C0]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryBg"
                      className="absolute inset-0 bg-[#B4532A] rounded-lg z-0"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1">
                    <Icon className="w-3 h-3" />
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-60">
            <Search className="w-3 h-3 text-[#7E7266] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. React, SQL)..."
              aria-label="Filter skills"
              className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-[#FBF8F3] border border-[#DDD1C0] text-[11px] text-[#221D18] placeholder-[#7E7266] focus:outline-none focus:border-[#B4532A]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear skill search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#7E7266] hover:text-[#221D18]"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        {/* Skills Grid or Empty State */}
        {filteredSkills.length === 0 ? (
          <div className="rounded-2xl border border-[#DDD1C0] bg-[#FBF8F3] p-10 text-center space-y-3">
            <p className="text-sm font-medium text-[#221D18]">No matching technologies found</p>
            <p className="text-xs text-[#5C5147]">
              No skills matched &ldquo;{query}&rdquo; in the {activeCategory} category.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-4 py-2 rounded-lg bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] text-xs font-medium transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="flex flex-wrap justify-center gap-3 max-w-5xl mx-auto">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} index={index} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
