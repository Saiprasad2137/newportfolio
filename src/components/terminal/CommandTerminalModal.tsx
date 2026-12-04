import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { developerInfo } from '../../data/developerInfo';
import { projectsData } from '../../data/projectsData';
import { skillsData } from '../../data/skillsData';

interface CommandTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: number;
  command: string;
  output: React.ReactNode;
}

export function CommandTerminalModal({ isOpen, onClose }: CommandTerminalModalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 1,
      command: 'welcome',
      output: (
        <div className="text-[#EDE4D5] space-y-1">
          <div>Portfolio Command Interface</div>
          <div>
            Type <span className="text-[#D67D55] font-semibold">help</span> to list available commands.
          </div>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let outputNode: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        outputNode = (
          <div className="space-y-1 text-xs">
            <div className="text-[#D67D55] font-semibold">Available Commands:</div>
            <div><span className="text-[#7BA589]">whoami</span> — Developer summary</div>
            <div><span className="text-[#7BA589]">skills</span> — Categorized technical stack</div>
            <div><span className="text-[#7BA589]">projects</span> — Featured case studies</div>
            <div><span className="text-[#7BA589]">contact</span> — Copy email &amp; view links</div>
            <div><span className="text-[#7BA589]">easteregg</span> — Trigger confetti</div>
            <div><span className="text-[#7BA589]">clear</span> — Clear terminal output</div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-[#EDE4D5]">
            <div><strong className="text-[#D67D55]">Name:</strong> {developerInfo.fullName}</div>
            <div><strong className="text-[#D67D55]">Role:</strong> {developerInfo.role}</div>
            <div><strong className="text-[#D67D55]">Summary:</strong> {developerInfo.tagline}</div>
            <div><strong className="text-[#7BA589]">Status:</strong> {developerInfo.status}</div>
          </div>
        );
        break;

      case 'skills': {
        const byCategory = (cat: string) =>
          skillsData.filter((s) => s.category === cat).map((s) => s.name).join(', ');
        outputNode = (
          <div className="space-y-1 text-[#EDE4D5]">
            <div><strong className="text-[#D67D55]">Frontend:</strong> {byCategory('Frontend')}</div>
            <div><strong className="text-[#D67D55]">Backend:</strong> {byCategory('Backend')}</div>
            <div><strong className="text-[#D67D55]">Database:</strong> {byCategory('Database')}</div>
            <div><strong className="text-[#D67D55]">Tools:</strong> {byCategory('Tools')}</div>
          </div>
        );
        break;
      }

      case 'projects':
        outputNode = (
          <div className="space-y-1 text-[#EDE4D5]">
            {projectsData.map((proj, idx) => (
              <div key={proj.id}>
                {idx + 1}. <strong className="text-[#E8B49A]">{proj.title}</strong> — {proj.tagline}
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        navigator.clipboard?.writeText(developerInfo.email).catch(() => {});
        outputNode = (
          <div className="space-y-1 text-[#7BA589]">
            <div>✓ Email copied to clipboard ({developerInfo.email})</div>
            <div className="text-[#EDE4D5]">GitHub: {developerInfo.github}</div>
            <div className="text-[#EDE4D5]">LinkedIn: {developerInfo.linkedin}</div>
          </div>
        );
        break;

      case 'easteregg':
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
        outputNode = (
          <div className="text-[#D99B52] font-semibold">
            Confetti triggered. Thanks for exploring!
          </div>
        );
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      default:
        outputNode = (
          <div className="text-[#E89B94]">
            Command not recognized: &ldquo;{cmd}&rdquo;. Type <span className="underline font-semibold">help</span> for available commands.
          </div>
        );
        break;
    }

    setLogs((prev) => [
      ...prev,
      { id: Date.now(), command: input, output: outputNode },
    ]);
    setInput('');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="terminal-modal-title"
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
          initial={{ opacity: 0, scale: 0.97, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -12 }}
          className="relative w-full max-w-2xl rounded-2xl overflow-hidden border border-[#3B3026] bg-[#231D17] shadow-2xl z-10 flex flex-col max-h-[80vh]"
        >
          <div className="flex items-center justify-between px-5 py-3.5 bg-[#1B1611] border-b border-[#3B3026]">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-[#D67D55]" />
              <span id="terminal-modal-title" className="font-mono text-xs font-semibold text-[#F5EFE6]">
                Command Terminal
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close command terminal"
              className="p-1.5 rounded-lg hover:bg-[#2E261E] text-[#A69888] hover:text-[#F5EFE6] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 font-mono text-xs sm:text-sm space-y-4 overflow-y-auto flex-1 bg-[#231D17]">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[#A69888]">
                  <span className="text-[#7BA589] font-bold">&gt;</span>
                  <span className="text-[#F5EFE6] font-semibold">{log.command}</span>
                </div>
                <div className="pl-4">{log.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={handleCommandSubmit}
            className="p-3 bg-[#1B1611] border-t border-[#3B3026] flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <span className="text-[#7BA589] font-bold pl-2">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Terminal command input"
              placeholder="Type a command (whoami, skills, projects, contact, help)..."
              className="flex-1 bg-transparent text-[#F5EFE6] focus:outline-none placeholder-[#7A6B5C]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#B4532A] hover:bg-[#9A431F] text-[#FBF8F3] font-sans text-xs font-medium"
            >
              Run
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
