import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { developerInfo } from '../../data/developerInfo';
import { LegalModal, type LegalTab } from '../legal/LegalModal';

export function Footer() {
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 bg-[#EDE4D5]/60 border-t border-[#DDD1C0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="font-semibold text-sm text-[#221D18]">
              {developerInfo.fullName}
            </span>
            <span className="text-xs text-[#5C5147]">
              Built with React, TypeScript &amp; Tailwind CSS • © {new Date().getFullYear()}
            </span>
          </div>

          {/* Legal & Trust Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C5147]">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="hover:text-[#9E4420] transition-colors"
            >
              Privacy
            </button>
            <span aria-hidden="true" className="text-[#C6B59E]">•</span>
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className="hover:text-[#9E4420] transition-colors"
            >
              Terms
            </button>
            <span aria-hidden="true" className="text-[#C6B59E]">•</span>
            <button
              type="button"
              onClick={() => setLegalTab('security')}
              className="hover:text-[#9E4420] transition-colors"
            >
              Security &amp; Colophon
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="px-3.5 py-2 rounded-xl bg-[#FBF8F3] hover:bg-[#E5D9C6] border border-[#DDD1C0] text-[#221D18] transition-colors flex items-center gap-1.5 text-xs font-medium"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#B4532A]" />
          </button>
        </div>
      </div>

      <LegalModal
        activeTab={legalTab}
        onClose={() => setLegalTab(null)}
        onChangeTab={(tab) => setLegalTab(tab)}
      />
    </footer>
  );
}
