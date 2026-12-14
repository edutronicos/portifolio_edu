import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CLOUD_PILLARS } from '../data/profile';
import { UI_COPY } from '../data/translations';
import type { CloudPillar, Lang } from '../types/portfolio';

interface CloudSectionProps {
  lang: Lang;
}

export function CloudSection({ lang }: CloudSectionProps) {
  const [activeId, setActiveId] = useState<CloudPillar['id']>('aws');
  const t = UI_COPY[lang];
  const activePillar =
    CLOUD_PILLARS.find((pillar) => pillar.id === activeId) ?? CLOUD_PILLARS[0];

  return (
    <section
      id="cloud"
      className="py-20 lg:py-24 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-white dark:bg-[#0E131D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.cloud.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t.cloud.title}
            </h2>
            <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {t.cloud.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.cloud.eyebrow}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F5F8] dark:bg-[#182030] border border-[#E2E7EE] dark:border-[#232D3F] self-start lg:self-end"
          >
            {CLOUD_PILLARS.map((pillar) => {
              const active = pillar.id === activePillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(pillar.id)}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {pillar.id === 'aws'
                    ? 'Amazon AWS'
                    : pillar.id === 'oci'
                      ? 'Oracle Cloud (OCI)'
                      : 'Docker & Infra'}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-[#FAFAFB] dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl overflow-hidden">
          {/* Pillar Header + FinOps Impact */}
          <div className="grid lg:grid-cols-12 gap-8 p-6 sm:p-8 border-b border-[#E2E7EE] dark:border-[#232D3F]">
            <div className="lg:col-span-7 space-y-3">
              <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
                {activePillar.regionOrSpec}
              </p>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {activePillar.name}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {activePillar.overview[lang]}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pl-8 lg:border-l border-[#E2E7EE] dark:border-[#232D3F] flex flex-col justify-center space-y-2">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.cloud.finopsTitle}
              </p>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {activePillar.finopsHighlight[lang]}
              </p>
            </div>
          </div>

          {/* Runtime Topology Strip */}
          <div className="px-6 sm:px-8 py-6 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-white/70 dark:bg-[#0F1520]">
            <p className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-4">
              {t.cloud.topologyTitle}
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {activePillar.topologyNodes.map((node, index) => (
                <div
                  key={node.label}
                  className="flex items-center justify-between gap-3 py-3 px-4 rounded-xl bg-[#FAFAFB] dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F]"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                      {node.label}
                    </p>
                    <p className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate mt-0.5">
                      {node.sublabel[lang]}
                    </p>
                  </div>
                  {index < activePillar.topologyNodes.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0 hidden lg:block" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Services Breakdown */}
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mb-6">
              {t.cloud.servicesTitle}
            </p>
            <div className="grid md:grid-cols-2 gap-x-10 gap-y-7">
              {activePillar.services.map((service) => (
                <div
                  key={service.name}
                  className="pt-4 border-t border-[#E2E7EE] dark:border-[#232D3F] space-y-1.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                      {service.name}
                    </h4>
                    <span className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
                      {service.role[lang]}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
