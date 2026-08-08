import { ArrowUp } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-background border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Brand */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-bold text-sm text-white">
              {developerInfo.name}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Full Stack MERN & AI Developer • ©2026
            </span>
          </div>

          {/* Center System Status Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface/80 border border-white/5 font-mono text-xs text-slate-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Developer OS v2026.1 • All Systems Operational</span>
          </div>

          {/* Right Action: Scroll Top */}
          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-surface/80 hover:bg-slate-800 border border-white/10 text-slate-400 hover:text-white transition-all duration-300 flex items-center gap-1.5 text-xs font-mono"
            title="Scroll to Top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
          </button>

        </div>
      </div>
    </footer>
  );
}
