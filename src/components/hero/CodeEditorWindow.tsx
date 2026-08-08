import { useState } from 'react';
import { Copy, Check, Terminal, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export function CodeEditorWindow() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'developer.ts' | 'stack.json'>('developer.ts');

  const codeString = `const developer = {
    name: "Sai Prasad",
    role: "Full Stack Developer",
    stack: ["React", "Node.js", "MongoDB", "TypeScript"],
    status: "Available",
    location: "Remote / Global",
    quote: "Building scalable digital experiences."
};`;

  const copyCode = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full max-w-xl mx-auto rounded-2xl glass-panel-glow overflow-hidden shadow-2xl border border-white/10"
    >
      {/* Window Title Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-surface/80 border-b border-white/10 backdrop-blur-md select-none">
        {/* macOS Dots */}
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80 border border-rose-600/40" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80 border border-amber-600/40" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80 border border-emerald-600/40" />
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 bg-background/60 px-3 py-1 rounded-lg border border-white/5 font-mono text-xs text-slate-400">
          <button
            onClick={() => setActiveTab('developer.ts')}
            className={`flex items-center gap-1.5 transition-colors ${
              activeTab === 'developer.ts' ? 'text-blue-400 font-semibold' : 'hover:text-slate-200'
            }`}
          >
            <Terminal className="w-3 h-3 text-blue-400" />
            developer.ts
          </button>
        </div>

        {/* Copy button */}
        <button
          onClick={copyCode}
          className="p-1.5 rounded-lg bg-surface-50 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          title="Copy snippet"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Editor Body */}
      <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-slate-950/70">
        <div className="flex gap-4">
          {/* Line Numbers */}
          <div className="select-none text-slate-600 text-right space-y-1">
            <div>1</div>
            <div>2</div>
            <div>3</div>
            <div>4</div>
            <div>5</div>
            <div>6</div>
            <div>7</div>
            <div>8</div>
          </div>

          {/* Syntax Highlighted Code */}
          <div className="space-y-1 text-slate-200">
            <div>
              <span className="text-purple-400 font-semibold">const</span>{' '}
              <span className="text-blue-400 font-semibold">developer</span>{' '}
              <span className="text-slate-400">=</span>{' '}
              <span className="text-amber-300">&#123;</span>
            </div>
            <div className="pl-4">
              <span className="text-slate-300">name</span>
              <span className="text-slate-400">: </span>
              <span className="text-emerald-400">"Sai Prasad"</span>
              <span className="text-slate-400">,</span>
            </div>
            <div className="pl-4">
              <span className="text-slate-300">role</span>
              <span className="text-slate-400">: </span>
              <span className="text-emerald-400">"Full Stack Developer"</span>
              <span className="text-slate-400">,</span>
            </div>
            <div className="pl-4">
              <span className="text-slate-300">stack</span>
              <span className="text-slate-400">: </span>
              <span className="text-purple-300">[</span>
              <span className="text-emerald-400">"React"</span>
              <span className="text-slate-400">, </span>
              <span className="text-emerald-400">"Node"</span>
              <span className="text-slate-400">, </span>
              <span className="text-emerald-400">"MongoDB"</span>
              <span className="text-purple-300">]</span>
              <span className="text-slate-400">,</span>
            </div>
            <div className="pl-4 flex items-center gap-2">
              <span className="text-slate-300">status</span>
              <span className="text-slate-400">: </span>
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                "Available"
              </span>
            </div>
            <div className="pl-4">
              <span className="text-slate-300">location</span>
              <span className="text-slate-400">: </span>
              <span className="text-emerald-400">"Remote / Global"</span>
              <span className="text-slate-400">,</span>
            </div>
            <div className="pl-4">
              <span className="text-slate-300">quote</span>
              <span className="text-slate-400">: </span>
              <span className="text-cyan-300">"Building scalable digital experiences."</span>
            </div>
            <div>
              <span className="text-amber-300">&#125;</span>
              <span className="text-slate-400">;</span>
            </div>
          </div>
        </div>

        {/* Live Terminal Output Bar */}
        <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span>Developer OS v2026.1 • Ready</span>
          </div>
          <div className="font-mono text-emerald-400">● 100% Modern Stack</div>
        </div>
      </div>
    </motion.div>
  );
}
