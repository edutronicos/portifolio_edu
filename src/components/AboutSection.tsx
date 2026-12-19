import { UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface AboutSectionProps {
  lang: Lang;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="sobre"
      className="py-16 lg:py-20 border-b border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#0E1724]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* First-Person Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
                {t.about.eyebrow}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
                {t.about.title}
              </h2>
            </div>

            <div className="space-y-4 text-base leading-[1.7] text-[#334E68] dark:text-[#C5D3E2] max-w-[65ch]">
              {t.about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* 3 Concise Pillars */}
          <div className="lg:col-span-5 bg-[#F7F9FA] dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl p-6 sm:p-7 divide-y divide-[#DCE5EA] dark:divide-[#22344A]">
            {t.about.pillars.map((pillar, idx) => (
              <div
                key={pillar.label}
                className="py-4 first:pt-0 last:pb-0 space-y-1.5"
              >
                <p className="font-display text-sm font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  <span className="font-mono text-xs text-[#0E7C86] dark:text-[#2CC2CE] mr-2 tabular-nums">
                    0{idx + 1}.
                  </span>
                  {pillar.label}
                </p>
                <p className="text-sm leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
                  {pillar.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
