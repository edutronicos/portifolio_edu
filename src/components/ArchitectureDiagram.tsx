import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { DiagramNode, Lang } from '../types/portfolio';

interface ArchitectureDiagramProps {
  title: string;
  subtitle: string;
  nodes: DiagramNode[];
  lang: Lang;
}

export function ArchitectureDiagram({
  title,
  subtitle,
  nodes,
  lang,
}: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const t = UI_COPY[lang];
  const activeNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  if (!activeNode) return null;

  return (
    <div className="flex flex-col h-full bg-[#F7F9FA] dark:bg-[#0D1623] border-t lg:border-t-0 lg:border-l border-[#DCE5EA] dark:border-[#22344A]">
      <div className="px-5 py-4 border-b border-[#DCE5EA] dark:border-[#22344A] bg-white/80 dark:bg-[#111C2B]/90">
        <p className="font-mono text-[11px] font-medium text-[#0E7C86] dark:text-[#2CC2CE]">
          {t.projects.inspectDiagramHint}
        </p>
        <h4 className="mt-1 font-display text-base font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
          {title}
        </h4>
        <p className="mt-0.5 text-xs text-[#526A80] dark:text-[#8FA3B8]">
          {subtitle}
        </p>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nodes.map((node, index) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`text-left p-3.5 rounded-xl border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86] ${
                  isSelected
                    ? 'bg-white dark:bg-[#162436] border-[#0E7C86] dark:border-[#2CC2CE] shadow-xs'
                    : 'bg-white/70 dark:bg-[#111C2B]/70 border-[#DCE5EA] dark:border-[#22344A] hover:border-[#8FA3B8] dark:hover:border-[#4B647D]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isSelected
                        ? 'text-[#0E7C86] dark:text-[#2CC2CE]'
                        : 'text-[#526A80] dark:text-[#8FA3B8]'
                    }`}
                  >
                    {node.step} • {node.layer[lang]}
                  </span>
                  {index < nodes.length - 1 && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected
                          ? 'text-[#0E7C86] dark:text-[#2CC2CE]'
                          : 'text-[#8FA3B8] dark:text-[#4B647D]'
                      }`}
                    />
                  )}
                </div>

                <p className="mt-1.5 font-display text-sm font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  {node.title[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#526A80] dark:text-[#8FA3B8]">
                  {node.subtitle[lang]}
                </p>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#DCE5EA] dark:border-[#22344A] space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs font-medium text-[#526A80] dark:text-[#8FA3B8]">
              {t.projects.diagramLayerLabel}:{' '}
              <span className="font-semibold text-[#0B1D33] dark:text-[#F1F5F9]">
                {activeNode.step}. {activeNode.title[lang]}
              </span>
            </p>
            <span className="font-mono text-[11px] text-[#0E7C86] dark:text-[#2CC2CE]">
              {activeNode.layer[lang]}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#334E68] dark:text-[#C5D3E2]">
            {activeNode.detail[lang]}
          </p>

          <p className="font-mono text-xs text-[#526A80] dark:text-[#8FA3B8]">
            {activeNode.technologies.join(' • ')}
          </p>
        </div>
      </div>
    </div>
  );
}
