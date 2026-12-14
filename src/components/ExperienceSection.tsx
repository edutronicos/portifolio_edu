import { CERTIFICATIONS, EDUCATION, EXPERIENCES } from '../data/profile';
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
      className="py-20 lg:py-24 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-white dark:bg-[#0E131D]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="space-y-3 max-w-2xl mb-14">
          <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
            {t.experience.eyebrow}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {t.experience.title}
          </h2>
          <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Chronological Editorial Timeline */}
        <div className="divide-y divide-[#E2E7EE] dark:divide-[#232D3F] border-t border-b border-[#E2E7EE] dark:border-[#232D3F]">
          {EXPERIENCES.map((exp, idx) => (
            <div
              key={exp.id}
              className="py-10 grid lg:grid-cols-12 gap-6 lg:gap-10"
            >
              {/* Left Column: Period & Organization */}
              <div className="lg:col-span-4 space-y-1.5">
                <p className="font-mono text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                  0{idx + 1} · {exp.period[lang]}
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                  {exp.company}
                </h3>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  {exp.location}
                </p>
              </div>

              {/* Right Column: Role, Responsibilities & Deliverables */}
              <div className="lg:col-span-8 space-y-5">
                <div className="space-y-2">
                  <h4 className="font-display text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                    {exp.role[lang]}
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                    {exp.summary[lang]}
                  </p>
                </div>

                <ul className="space-y-2">
                  {exp.highlights.map((item, i) => (
                    <li
                      key={i}
                      className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="font-mono text-[#64748B] dark:text-[#64748B] select-none"
                      >
                        —
                      </span>
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>

                {exp.outcomes && exp.outcomes.length > 0 && (
                  <div className="pt-4 border-t border-[#E2E7EE]/80 dark:border-[#232D3F]/80 space-y-2">
                    <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                      {t.experience.outcomesLabel}
                    </p>
                    <ul className="space-y-1.5">
                      {exp.outcomes.map((outcome, i) => (
                        <li
                          key={i}
                          className="text-sm leading-relaxed text-[#0F172A] dark:text-[#E2E8F0] flex items-start gap-2.5"
                        >
                          <span
                            aria-hidden="true"
                            className="font-mono text-[#2563EB] dark:text-[#60A5FA] select-none"
                          >
                            +
                          </span>
                          <span>{outcome[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Academic Background & Certifications */}
        <div className="mt-14 grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5 bg-[#FAFAFB] dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl p-6 sm:p-7 space-y-3">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.experience.educationTitle}
            </p>
            <h3 className="font-display text-lg font-bold text-[#0F172A] dark:text-[#F8FAFC]">
              {EDUCATION.degree[lang]}
            </h3>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1]">
              {EDUCATION.institution}
            </p>
            <p className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
              {EDUCATION.period}
            </p>
          </div>

          <div className="md:col-span-7 bg-[#FAFAFB] dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl p-6 sm:p-7 space-y-4">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.experience.certificationsTitle}
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {CERTIFICATIONS.map((cert, idx) => (
                <li
                  key={idx}
                  className="text-sm text-[#475569] dark:text-[#CBD5E1] flex items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA] mt-0.5 tabular-nums"
                  >
                    0{idx + 1}
                  </span>
                  <span>{cert[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
