import { DIFFERENTIATORS, SKILL_GROUPS } from '../data/profile';
import { UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface SkillsSectionProps {
  lang: Lang;
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="competencias"
      className="py-20 lg:py-24 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-[#FAFAFB] dark:bg-[#0B0F17]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="space-y-3 max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {t.skills.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {t.skills.title}
          </h2>
          <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {t.skills.subtitle}
          </p>
        </div>

        {/* Clean Editorial Matrix — Zero Pill Clutter */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <div
              key={group.id}
              className={`bg-white dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl p-6 flex flex-col justify-between ${
                idx === 3 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                <div className="space-y-1 pb-5 border-b border-[#E2E7EE] dark:border-[#232D3F]">
                  <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {group.title[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                    {group.subtitle[lang]}
                  </p>
                </div>

                <ul className="divide-y divide-[#E2E7EE]/80 dark:divide-[#232D3F]/80 mt-2">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="py-3 flex items-baseline justify-between gap-4"
                    >
                      <span className="text-sm font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                        {item.name}
                      </span>
                      {item.level && (
                        <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] whitespace-nowrap shrink-0">
                          {item.level[lang]}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Differentiators Strip */}
        <div className="mt-14 pt-10 border-t border-[#E2E7EE] dark:border-[#232D3F]">
          <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC] mb-6">
            {t.skills.differentiatorsTitle}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {DIFFERENTIATORS.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                  0{idx + 1}.
                </p>
                <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {item[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
