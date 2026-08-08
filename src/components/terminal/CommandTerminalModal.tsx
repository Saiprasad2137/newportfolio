import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { developerInfo } from '../../data/developerInfo';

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
        <div className="text-slate-300 space-y-1">
          <div>Developer OS Command Line Interface v2026.1</div>
          <div>Type <span className="text-blue-400 font-bold">help</span> to list available commands.</div>
        </div>
      ),
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  // Global Ctrl+K / Cmd+K keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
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
            <div className="text-blue-400 font-bold">Available Commands:</div>
            <div><span className="text-emerald-400">whoami</span> — View developer profile & summary</div>
            <div><span className="text-emerald-400">skills</span> — Display core technical stack</div>
            <div><span className="text-emerald-400">projects</span> — List featured projects</div>
            <div><span className="text-emerald-400">contact</span> — Copy email & contact links</div>
            <div><span className="text-emerald-400">matrix</span> — Toggle digital matrix effect</div>
            <div><span className="text-emerald-400">easteregg</span> — Trigger celebratory confetti</div>
            <div><span className="text-emerald-400">clear</span> — Clear terminal window output</div>
          </div>
        );
        break;

      case 'whoami':
        outputNode = (
          <div className="space-y-1 text-slate-200">
            <div><strong className="text-blue-400">Name:</strong> {developerInfo.name}</div>
            <div><strong className="text-blue-400">Role:</strong> {developerInfo.role}</div>
            <div><strong className="text-blue-400">Tagline:</strong> {developerInfo.tagline}</div>
            <div><strong className="text-emerald-400">Status:</strong> {developerInfo.status}</div>
          </div>
        );
        break;

      case 'skills':
        outputNode = (
          <div className="space-y-1 text-slate-200">
            <div><strong className="text-purple-400">Frontend:</strong> React 19, TypeScript, Next.js, Tailwind CSS, Framer Motion</div>
            <div><strong className="text-purple-400">Backend:</strong> Node.js, Express, REST & GraphQL APIs, Python FastAPI</div>
            <div><strong className="text-purple-400">Database:</strong> MongoDB, Mongoose, PostgreSQL, Prisma, Redis</div>
            <div><strong className="text-purple-400">Tools & Cloud:</strong> Git, GitHub, Docker, Vercel, AWS S3, OpenAI SDK</div>
          </div>
        );
        break;

      case 'projects':
        outputNode = (
          <div className="space-y-1 text-slate-200">
            <div>1. <strong className="text-cyan-300">ManageX</strong> — Enterprise Agile Task & Workspace Management Platform</div>
            <div>2. <strong className="text-cyan-300">Loomify</strong> — Next-Gen Video Recording & Cloud Collaboration Suite</div>
            <div>3. <strong className="text-cyan-300">AI Interview Bot</strong> — Intelligent Mock Technical Interviewer</div>
            <div>4. <strong className="text-cyan-300">SkyPulse Weather OS</strong> — Climate Intelligence Dashboard</div>
            <div>5. <strong className="text-cyan-300">Zoo Explorer 3D</strong> — Interactive 3D Sanctuary Experience</div>
          </div>
        );
        break;

      case 'contact':
        navigator.clipboard.writeText(developerInfo.email);
        outputNode = (
          <div className="space-y-1 text-emerald-400">
            <div>✓ Email address copied to clipboard! ({developerInfo.email})</div>
            <div className="text-slate-300">GitHub: {developerInfo.github}</div>
            <div className="text-slate-300">LinkedIn: {developerInfo.linkedin}</div>
          </div>
        );
        break;

      case 'easteregg':
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        outputNode = (
          <div className="text-amber-300 font-bold">
            🎉 Easter egg unlocked! Keep building great software!
          </div>
        );
        break;

      case 'matrix':
        outputNode = (
          <div className="font-mono text-emerald-400 space-y-0.5 text-[11px] animate-pulse">
            <div>01000100 01100101 01110110 01100101 01101100 01101111 01110000 01100101 01110010</div>
            <div>Wake up, Neo... Developer OS has you.</div>
            <div>01010011 01100001 01101001 00100000 01010000 01110010 01100001 01110011 01100001 01100100</div>
          </div>
        );
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      default:
        outputNode = (
          <div className="text-rose-400">
            Command not recognized: "{cmd}". Type <span className="underline font-bold">help</span> for command list.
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-background/80 backdrop-blur-xl"
        />

        {/* Modal Terminal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl glass-panel-glow rounded-3xl overflow-hidden border border-white/15 shadow-2xl z-10 flex flex-col max-h-[80vh]"
        >
          {/* Top Title Bar */}
          <div className="flex items-center justify-between px-5 py-3.5 bg-surface/90 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-blue-400" />
              <span className="font-mono text-xs font-bold text-white">
                Developer OS Terminal CLI
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-surface-50 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Terminal Output Area */}
          <div className="p-5 font-mono text-xs sm:text-sm space-y-4 overflow-y-auto custom-scrollbar flex-1 bg-slate-950/80">
            {logs.map((log) => (
              <div key={log.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400 font-bold">&gt;</span>
                  <span className="text-white font-semibold">{log.command}</span>
                </div>
                <div className="pl-4">{log.output}</div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Command Line */}
          <form
            onSubmit={handleCommandSubmit}
            className="p-3 bg-surface/90 border-t border-white/10 flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <span className="text-emerald-400 font-bold pl-2">&gt;</span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a command (whoami, skills, projects, contact, help)..."
              className="flex-1 bg-transparent text-white focus:outline-none placeholder-slate-500"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white font-sans text-xs font-medium"
            >
              Execute
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
