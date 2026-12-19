import { EXPERIENCES } from '../data/profile';
import { UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface ExperienceSectionProps {
  lang: Lang;
}

export function ExperienceSection({ lang }: ExperienceSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="experiencia"
      className="py-16 lg:py-20 border-b border-[#DCE5EA] dark:border-[#22344A] bg-[#F7F9FA] dark:bg-[#0B131E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl mb-10">
          <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
            {t.experience.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
            {t.experience.title}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
            {t.experience.subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#DCE5EA] dark:divide-[#22344A] border-t border-b border-[#DCE5EA] dark:border-[#22344A]">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className={`grid lg:grid-cols-12 gap-4 lg:gap-8 ${
                exp.compact ? 'py-6' : 'py-8'
              }`}
            >
              {/* Left: Period, Company & Location */}
              <div className="lg:col-span-4 space-y-1">
                <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE] tabular-nums">
                  {exp.period[lang]}
                </p>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  {exp.company}
                </h3>
                {exp.location && (
                  <p className="text-xs text-[#526A80] dark:text-[#8FA3B8]">
                    {exp.location}
                  </p>
                )}
              </div>

              {/* Right: Role, Results FIRST, then Responsibilities */}
              <div className="lg:col-span-8 space-y-4">
                <h4 className="font-display text-lg sm:text-xl font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  {exp.role[lang]}
                </h4>

                {exp.compact && exp.summary ? (
                  <p className="text-sm leading-relaxed text-[#334E68] dark:text-[#C5D3E2]">
                    {exp.summary[lang]}
                  </p>
                ) : (
                  <div className="space-y-5">
                    {exp.results && exp.results.length > 0 && (
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#0E7C86] dark:text-[#2CC2CE]">
                          {t.experience.resultsLabel}
                        </p>
                        <ul className="space-y-2">
                          {exp.results.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed text-[#0B1D33] dark:text-[#F1F5F9] flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono text-[#0E7C86] dark:text-[#2CC2CE] select-none shrink-0"
                              >
                                +
                              </span>
                              <span>{item[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {exp.responsibilities && exp.responsibilities.length > 0 && (
                      <div className="space-y-2 pt-3 border-t border-[#DCE5EA]/80 dark:border-[#22344A]/80">
                        <p className="text-xs font-bold text-[#526A80] dark:text-[#8FA3B8]">
                          {t.experience.responsibilitiesLabel}
                        </p>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed text-[#334E68] dark:text-[#C5D3E2] flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="font-mono text-[#526A80] dark:text-[#8FA3B8] select-none shrink-0"
                              >
                                —
                              </span>
                              <span>{item[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
