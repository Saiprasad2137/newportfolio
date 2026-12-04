import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Menu, X } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';
import { GithubIcon, LinkedinIcon } from '../common/BrandIcons';

interface NavbarProps {
  onOpenTerminal: () => void;
}

export function Navbar({ onOpenTerminal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sectionIds = ['home', 'projects', 'achievements', 'skills', 'experience', 'about', 'contact'];
    const visibilityMap = new Map<string, number>();

    const updateActiveFromVisibility = () => {
      if (window.scrollY < 80) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + Math.ceil(window.scrollY) >=
        document.documentElement.scrollHeight - 140;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      let bestId = '';
      let bestRatio = 0;

      for (const id of sectionIds) {
        const ratio = visibilityMap.get(id) ?? 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      if (bestId) {
        setActiveSection(bestId);
        return;
      }

      const anchorY = window.innerHeight * 0.35;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY && rect.bottom >= anchorY) {
          setActiveSection(id);
          break;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilityMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        }
        updateActiveFromVisibility();
      },
      {
        rootMargin: '-15% 0px -30% 0px',
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      updateActiveFromVisibility();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-40 transition-all duration-200 border-b border-[#D4C5AF] bg-[#FBF8F3]/95 backdrop-blur-md ${
        scrolled ? 'py-3 shadow-sm' : 'py-3.5'
      }`}
    >
      {/* Accessibility Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#B4532A] focus:text-[#FBF8F3] focus:text-xs focus:font-medium"
      >
        Skip to main content
      </a>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Top Left: Brand + GitHub & LinkedIn Buttons */}
          <div className="flex items-center gap-3">
            <a href="#home" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-[#EDE4D5] border border-[#D4C5AF] group-hover:border-[#B4532A] flex items-center justify-center transition-colors">
                <span className="font-bold text-xs text-[#221D18] tracking-tight">SP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-sm text-[#221D18] group-hover:text-[#9E4420] transition-colors">
                  {developerInfo.name}
                </span>
                <span className="text-[11px] text-[#5C5147] font-mono">
                  Software Engineer
                </span>
              </div>
            </a>

            <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-[#DDD1C0]">
              <a
                href={developerInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                title="GitHub"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FBF8F3] hover:bg-[#EDE4D5] border border-[#DDD1C0] hover:border-[#B4532A] text-[#221D18] text-xs font-medium transition-colors"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">GitHub</span>
              </a>
              <a
                href={developerInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                title="LinkedIn"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#FBF8F3] hover:bg-[#EDE4D5] border border-[#DDD1C0] hover:border-[#B4532A] text-[#221D18] text-xs font-medium transition-colors"
              >
                <LinkedinIcon className="w-3.5 h-3.5 text-[#9E4420]" />
                <span className="hidden xl:inline">LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 bg-[#FBF8F3]/90 border border-[#DDD1C0] rounded-full px-2 py-1 backdrop-blur-md"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3 py-1.5 text-xs font-medium transition-colors rounded-full ${
                    isActive ? 'text-[#221D18]' : 'text-[#5C5147] hover:text-[#221D18]'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#EDE4D5] border border-[#C6B59E] rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Corner Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenTerminal}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FBF8F3] hover:bg-[#EDE4D5] border border-[#DDD1C0] text-[#5C5147] hover:text-[#221D18] text-xs font-mono transition-colors"
                aria-label="Open command menu (Ctrl+K)"
                title="Open Command Menu (Ctrl+K)"
              >
                <Terminal className="w-3.5 h-3.5 text-[#B4532A]" />
                <span>Cmd+K</span>
              </button>

              <a
                href="#contact"
                className="px-4 py-1.5 rounded-lg bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] text-xs font-medium transition-colors"
              >
                Contact
              </a>
            </div>

            {/* Mobile Terminal + Menu Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={onOpenTerminal}
                className="sm:hidden p-2.5 rounded-lg bg-[#FBF8F3] border border-[#DDD1C0] text-[#B4532A]"
                aria-label="Open Command Menu"
              >
                <Terminal className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-lg bg-[#FBF8F3] border border-[#DDD1C0] text-[#5C5147] hover:text-[#221D18]"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#FBF8F3]/95 border-b border-[#DDD1C0] backdrop-blur-xl overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={activeSection === link.id ? 'page' : undefined}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-[#EDE4D5] text-[#221D18] border border-[#C6B59E]'
                      : 'text-[#5C5147] hover:bg-[#EDE4D5]/60'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
