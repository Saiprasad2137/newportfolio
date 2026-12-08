import { useState } from 'react';
import {
  ShieldCheck,
  TrendingUp,
  Dumbbell,
  Calendar,
  ShoppingBag,
  Search,
  Bot,
  Terminal,
  CheckCircle2,
  Eye,
} from 'lucide-react';
import type { Project } from '../../data/projectsData';

interface ProjectPreviewMockupProps {
  project: Project;
  compact?: boolean;
}

export function ProjectPreviewMockup({ project, compact = true }: ProjectPreviewMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotUrl && !imgFailed) {
    if (!compact) {
      return (
        <div className="w-full h-full p-3 bg-[#F5EFE6] flex items-center justify-center">
          <img
            src={project.screenshotUrl}
            alt={`${project.title} preview`}
            onError={() => setImgFailed(true)}
            className="max-w-full max-h-full object-contain rounded-lg border border-[#DDD1C0] shadow-sm"
          />
        </div>
      );
    }

    return (
      <div className="w-full h-full p-2.5 bg-[#F5EFE6]">
        <div className="relative w-full h-full rounded-lg overflow-hidden border border-[#DDD1C0] shadow-sm">
          <img
            src={project.screenshotUrl}
            alt={`${project.title} preview`}
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
          />
        </div>
      </div>
    );
  }

  const renderInnerUi = () => {
    switch (project.id) {
      case 'startup-management':
        return (
          <div className="h-full flex flex-col justify-between gap-2 text-[10px]">
            <div className="flex items-center justify-between border-b border-[#3B3026] pb-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
                <TrendingUp className="w-3.5 h-3.5 text-[#D67D55]" />
                <span>Funding Pipeline</span>
              </div>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#3F624D]/30 text-[#A7C9B4] border border-[#5A8268]/40 font-mono text-[9px]">
                <ShieldCheck className="w-2.5 h-2.5" /> RBAC: Investor
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                { label: 'Seed', val: '$450K', bar: 'w-4/5 bg-[#D67D55]' },
                { label: 'Series A', val: '$2.4M', bar: 'w-3/5 bg-[#C68B3C]' },
                { label: 'Startups', val: '18', bar: 'w-full bg-[#7BA589]' },
              ].map((kpi) => (
                <div key={kpi.label} className="p-2 rounded-lg bg-[#2D251D] border border-[#3B3026]">
                  <div className="text-[9px] text-[#A69888] font-mono">{kpi.label}</div>
                  <div className="text-xs font-bold text-[#F5EFE6] mt-0.5">{kpi.val}</div>
                  <div className="h-1 bg-[#1A1510] rounded-full mt-1.5 overflow-hidden">
                    <div className={`h-full rounded-full ${kpi.bar}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-end gap-1.5 h-10 px-1 pt-1 bg-[#1B1611] rounded-lg border border-[#3B3026]">
              {[40, 65, 52, 85, 72, 95].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="flex-1 rounded-t bg-gradient-to-t from-[#B4532A] to-[#D99B52]"
                />
              ))}
            </div>
          </div>
        );

      case 'personal-training-management':
        return (
          <div className="h-full flex flex-col justify-between gap-2 text-[10px]">
            <div className="flex items-center justify-between border-b border-[#3B3026] pb-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
                <Dumbbell className="w-3.5 h-3.5 text-[#7BA589]" />
                <span>Trainer Console</span>
              </div>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#B4532A]/25 text-[#E8B49A] border border-[#B4532A]/40 font-mono text-[9px]">
                <Calendar className="w-2.5 h-2.5" /> 12 Sessions
              </span>
            </div>

            <div className="space-y-1.5">
              {[
                { client: 'Arjun K.', plan: 'Strength • Day 4', pct: 85, color: 'bg-[#7BA589]' },
                { client: 'Meera S.', plan: 'HIIT Conditioning', pct: 70, color: 'bg-[#D67D55]' },
              ].map((row) => (
                <div key={row.client} className="p-2 rounded-lg bg-[#2D251D] border border-[#3B3026] flex items-center justify-between gap-2">
                  <div>
                    <div className="font-semibold text-[#F5EFE6]">{row.client}</div>
                    <div className="text-[9px] text-[#A69888] font-mono">{row.plan}</div>
                  </div>
                  <div className="w-20">
                    <div className="text-right text-[9px] font-mono text-[#EDE4D5] mb-0.5">{row.pct}%</div>
                    <div className="h-1.5 bg-[#1A1510] rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${row.color}`} style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-[#A69888] px-1">
              <span>REST API Sync: Active</span>
              <span className="text-[#7BA589]">● MongoDB Connected</span>
            </div>
          </div>
        );

      case 'loomify-handmade-marketplace':
        return (
          <div className="h-full flex flex-col justify-between gap-2 text-[10px]">
            <div className="flex items-center justify-between border-b border-[#3B3026] pb-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
                <ShoppingBag className="w-3.5 h-3.5 text-[#D99B52]" />
                <span>Loomify Storefront</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#2D251D] text-[#EDE4D5] border border-[#3B3026] font-mono text-[9px]">
                <Search className="w-2.5 h-2.5 text-[#D99B52]" /> Filter Crafts
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {[
                { item: 'Handloom Silk', price: '₹1,499', tag: 'Weaves' },
                { item: 'Clay Vase', price: '₹799', tag: 'Ceramics' },
                { item: 'Bamboo Lamp', price: '₹1,199', tag: 'Decor' },
              ].map((product) => (
                <div key={product.item} className="p-2 rounded-lg bg-[#2D251D] border border-[#3B3026] flex flex-col justify-between">
                  <div className="h-6 rounded bg-[#B4532A]/20 border border-[#D67D55]/30 mb-1.5 flex items-center justify-center text-[8px] font-mono text-[#E8B49A]">
                    {product.tag}
                  </div>
                  <div className="font-semibold text-[#F5EFE6] truncate text-[9px]">{product.item}</div>
                  <div className="text-[#D99B52] font-mono text-[9px] mt-0.5">{product.price}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-[9px] font-mono text-[#A69888] px-1">
              <span>Artisan Catalog</span>
              <span className="text-[#7BA589]">MySQL Indexed</span>
            </div>
          </div>
        );

      case 'ai-interview-chatbot':
      default:
        return (
          <div className="h-full flex flex-col justify-between gap-2 text-[10px]">
            <div className="flex items-center justify-between border-b border-[#3B3026] pb-1.5">
              <div className="flex items-center gap-1.5 font-semibold text-[#F5EFE6]">
                <Bot className="w-3.5 h-3.5 text-[#D99B52]" />
                <span>DSA Simulator</span>
              </div>
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#C68B3C]/20 text-[#E5BD7D] border border-[#C68B3C]/35 font-mono text-[9px]">
                <Terminal className="w-2.5 h-2.5" /> C++ Engine
              </span>
            </div>

            <div className="p-2 rounded-lg bg-[#1B1611] border border-[#3B3026] font-mono text-[9px] text-[#EDE4D5] space-y-1">
              <div className="text-[#D99B52]">Q: Shortest path in unweighted graph?</div>
              <div className="text-[#A69888]">vector&lt;int&gt; bfs(int src, adj) &#123; ... &#125;</div>
            </div>

            <div className="p-2 rounded-lg bg-[#3F624D]/25 border border-[#5A8268]/40 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[#A7C9B4] font-mono text-[9px]">
                <CheckCircle2 className="w-3 h-3" /> Optimal O(V + E)
              </span>
              <span className="text-[#E5BD7D] font-mono text-[9px]">Score: 94/100</span>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className={`w-[88%] ${
        compact ? 'h-[84%]' : 'h-[86%] max-w-xl'
      } bg-[#231D17]/95 rounded-xl border border-[#4D3F32] p-3.5 flex flex-col justify-between backdrop-blur-md group-hover:scale-[1.03] transition-transform duration-500 shadow-2xl relative overflow-hidden`}
    >
      {renderInnerUi()}

      {compact && (
        <div className="absolute inset-x-0 bottom-0 h-7 bg-gradient-to-t from-[#231D17] via-[#231D17]/85 to-transparent flex items-end justify-end px-3 pb-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#E8B49A]">
            <Eye className="w-3 h-3" /> Expand Case Study
          </span>
        </div>
      )}
    </div>
  );
}
