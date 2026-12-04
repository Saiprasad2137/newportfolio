import { useEffect } from 'react';
import { X, ShieldCheck, Lock, FileText } from 'lucide-react';

export type LegalTab = 'privacy' | 'terms' | 'security';

interface LegalModalProps {
  activeTab: LegalTab | null;
  onClose: () => void;
  onChangeTab: (tab: LegalTab) => void;
}

export function LegalModal({ activeTab, onClose, onChangeTab }: LegalModalProps) {
  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#221D18]/65 backdrop-blur-sm"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-xl rounded-2xl border border-[#DDD1C0] bg-[#FBF8F3] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-[#EDE4D5] border-b border-[#DDD1C0]">
          <h2 id="legal-modal-title" className="text-sm font-semibold text-[#221D18]">
            Site Governance, Privacy &amp; Trust
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#5C5147] hover:text-[#221D18] hover:bg-[#E5D9C6] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex border-b border-[#DDD1C0] px-5 gap-4 text-xs font-medium bg-[#F5EFE6]">
          {[
            { id: 'privacy' as const, label: 'Privacy Policy', icon: ShieldCheck },
            { id: 'terms' as const, label: 'Terms of Use', icon: FileText },
            { id: 'security' as const, label: 'Security & Architecture', icon: Lock },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`py-3 border-b-2 flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'border-[#B4532A] text-[#221D18]'
                    : 'border-transparent text-[#5C5147] hover:text-[#221D18]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#B4532A]" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 text-sm text-[#5C5147] leading-relaxed space-y-3 max-h-[65vh] overflow-y-auto">
          {activeTab === 'privacy' && (
            <>
              <p>
                This portfolio sets <strong className="text-[#221D18]">zero tracking cookies</strong> and
                runs no third-party ad or behavioral analytics scripts.
              </p>
              <p>
                Contact form drafts and client-side rate-limit timestamps are stored solely in your
                browser&apos;s <code className="text-[#9E4420] font-mono text-xs">localStorage</code>.
                Messages submitted through the form are sanitized locally and transmitted only when
                you explicitly submit via the configured endpoint or your email client.
              </p>
            </>
          )}

          {activeTab === 'terms' && (
            <>
              <p>
                Project case studies, architecture diagrams, and source descriptions are presented
                for portfolio review and technical evaluation.
              </p>
              <p>
                External links (GitHub, LinkedIn, certification issuers) navigate to third-party
                platforms governed by their respective terms and privacy policies.
              </p>
            </>
          )}

          {activeTab === 'security' && (
            <>
              <p>
                This static client bundle contains <strong className="text-[#221D18]">no API secrets</strong>.
                Optional integrations (such as a Formspree/serverless contact endpoint) are configured
                strictly through build-time public environment variables.
              </p>
              <p>
                All user inputs undergo HTML/control-character sanitization, schema validation,
                honeypot bot filtering, and sliding-window rate limiting prior to submission.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
