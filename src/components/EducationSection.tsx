import { COURSES, EDUCATION } from '../data/profile';
import { UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface EducationSectionProps {
  lang: Lang;
}

export function EducationSection({ lang }: EducationSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="formacao"
      className="py-16 lg:py-20 border-b border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#0E1724]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 max-w-2xl mb-8">
          <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
            {t.education.eyebrow}
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
            {t.education.title}
          </h2>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-6 bg-[#F7F9FA] dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-6 space-y-2 shadow-xs">
            <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
              {t.education.degreeLabel}
            </p>
            <h3 className="font-display text-lg font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
              {EDUCATION.degree[lang]}
            </h3>
            <p className="text-sm text-[#334E68] dark:text-[#C5D3E2]">
              {EDUCATION.institution[lang]}
            </p>
            <p className="font-mono text-xs text-[#526A80] dark:text-[#8FA3B8] pt-1">
              {EDUCATION.completion[lang]}
            </p>
          </div>

          <div className="md:col-span-6 bg-[#F7F9FA] dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-6 space-y-3 shadow-xs">
            <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
              {t.education.coursesLabel}
            </p>
            <ul className="space-y-2.5">
              {COURSES.map((course, idx) => (
                <li
                  key={idx}
                  className="text-sm leading-relaxed text-[#0B1D33] dark:text-[#F1F5F9] flex items-start gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#0E7C86] dark:text-[#2CC2CE] mt-0.5 tabular-nums shrink-0"
                  >
                    0{idx + 1}
                  </span>
                  <span>{course[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
