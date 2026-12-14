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
    <div className="flex flex-col h-full bg-[#F3F5F8]/70 dark:bg-[#0E141F] border-t lg:border-t-0 lg:border-l border-[#E2E7EE] dark:border-[#232D3F]">
      {/* Diagram Header */}
      <div className="px-6 py-5 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-white/70 dark:bg-[#121824]/80">
        <p className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
          {t.projects.inspectDiagramHint}
        </p>
        <h4 className="mt-1 font-display text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
          {title}
        </h4>
        <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
          {subtitle}
        </p>
      </div>

      {/* Interactive Stage Flow */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
          {nodes.map((node, index) => {
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={`group text-left p-4 rounded-xl border transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isSelected
                    ? 'bg-white dark:bg-[#161F30] border-[#2563EB] dark:border-[#3B82F6] shadow-sm'
                    : 'bg-white/60 dark:bg-[#121824]/70 border-[#E2E7EE] dark:border-[#232D3F] hover:border-[#94A3B8] dark:hover:border-[#475569]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      isSelected
                        ? 'text-[#2563EB] dark:text-[#60A5FA]'
                        : 'text-[#64748B] dark:text-[#94A3B8]'
                    }`}
                  >
                    {node.step} · {node.layer[lang]}
                  </span>
                  {index < nodes.length - 1 && (
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#2563EB] dark:text-[#60A5FA] translate-x-0.5'
                          : 'text-[#94A3B8] dark:text-[#475569]'
                      }`}
                    />
                  )}
                </div>

                <p className="mt-2 font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {node.title[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {node.subtitle[lang]}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Node Technical Spec Inspector */}
        <div className="pt-5 border-t border-[#E2E7EE] dark:border-[#232D3F] space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
              {t.projects.diagramLayerLabel}:{' '}
              <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {activeNode.step}. {activeNode.title[lang]}
              </span>
            </p>
            <span className="font-mono text-[11px] text-[#2563EB] dark:text-[#60A5FA]">
              {activeNode.layer[lang]}
            </span>
          </div>

          <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {activeNode.detail[lang]}
          </p>

          <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] leading-relaxed">
            {activeNode.technologies.join('  ·  ')}
          </p>
        </div>
      </div>
    </div>
  );
}
