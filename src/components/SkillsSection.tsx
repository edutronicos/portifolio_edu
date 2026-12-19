import { SKILL_GROUPS } from '../data/profile';
import { SKILL_LEVEL_LABELS, UI_COPY } from '../data/translations';
import type { Lang, SkillLevel } from '../types/portfolio';

interface SkillsSectionProps {
  lang: Lang;
}

function levelTextClass(level: SkillLevel): string {
  switch (level) {
    case 'core':
      return 'text-[#0E7C86] dark:text-[#2CC2CE] font-semibold';
    case 'practical':
      return 'text-[#334E68] dark:text-[#C5D3E2] font-medium';
    case 'complementary':
      return 'text-[#526A80] dark:text-[#8FA3B8] font-normal';
  }
}

export function SkillsSection({ lang }: SkillsSectionProps) {
  const t = UI_COPY[lang];
  const levelLabels = SKILL_LEVEL_LABELS[lang];

  return (
    <section
      id="competencias"
      className="py-16 lg:py-20 border-b border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#0E1724]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
              {t.skills.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
              {t.skills.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
              {t.skills.subtitle}
            </p>
          </div>

          <p className="text-xs text-[#526A80] dark:text-[#8FA3B8] shrink-0">
            <span className="font-semibold text-[#0B1D33] dark:text-[#F1F5F9] mr-2">
              {t.skills.legendLabel}:
            </span>
            <span className="text-[#0E7C86] dark:text-[#2CC2CE] font-semibold">
              {levelLabels.core}
            </span>
            {' · '}
            <span className="text-[#334E68] dark:text-[#C5D3E2] font-medium">
              {levelLabels.practical}
            </span>
            {' · '}
            <span>{levelLabels.complementary}</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="bg-[#F7F9FA] dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-5 sm:p-6 shadow-xs"
            >
              <h3 className="font-display text-base font-bold text-[#0B1D33] dark:text-[#F1F5F9] pb-3.5 border-b border-[#DCE5EA] dark:border-[#22344A]">
                {group.title[lang]}
              </h3>

              <ul className="divide-y divide-[#DCE5EA]/80 dark:divide-[#22344A]/80 mt-1">
                {group.items.map((item) => (
                  <li
                    key={item.name.pt}
                    className="py-2.5 flex items-baseline justify-between gap-3"
                  >
                    <span className="text-sm text-[#0B1D33] dark:text-[#F1F5F9]">
                      {item.name[lang]}
                    </span>
                    <span
                      className={`text-xs whitespace-nowrap shrink-0 ${levelTextClass(
                        item.level
                      )}`}
                    >
                      {levelLabels[item.level]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs sm:text-sm text-[#526A80] dark:text-[#8FA3B8] leading-relaxed">
          {t.skills.infraFootnote}
        </p>
      </div>
    </section>
  );
}
