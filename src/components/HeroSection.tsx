import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FileDown, MapPin } from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface HeroSectionProps {
  lang: Lang;
}

/**
 * Drop your professional portrait at /public/assets/profile-photo.jpg
 * (square or 4:5 portrait works best). It loads automatically with zero code edits.
 */
function ProfilePortrait({ lang }: { lang: Lang }) {
  const [photoMissing, setPhotoMissing] = useState(false);
  const t = UI_COPY[lang];

  return (
    <div className="shrink-0">
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-48 lg:h-48 rounded-2xl overflow-hidden border border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#111C2B] shadow-xs flex items-center justify-center">
        {!photoMissing ? (
          <img
            src={PROFILE_LINKS.profilePhoto}
            alt={
              lang === 'pt'
                ? 'Foto profissional de Eduardo Guimarães'
                : 'Professional portrait of Eduardo Guimarães'
            }
            referrerPolicy="no-referrer"
            onError={() => setPhotoMissing(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2 px-3 text-center bg-[#EEF3F6]/80 dark:bg-[#162436]"
            aria-label={t.hero.photoHint}
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#0E7C86]/35 dark:border-[#2CC2CE]/40 bg-white dark:bg-[#111C2B] flex items-center justify-center">
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E7C86] dark:text-[#2CC2CE]">
                EG
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#526A80] dark:text-[#8FA3B8]">
              {t.hero.photoHint}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroSection({ lang }: HeroSectionProps) {
  const t = UI_COPY[lang];

  return (
    <section
      id="topo"
      className="border-b border-[#DCE5EA] dark:border-[#22344A] bg-[#F7F9FA] dark:bg-[#0B131E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="flex flex-col-reverse md:flex-row md:items-center justify-between gap-8 lg:gap-12">
          {/* Primary Positioning Block */}
          <div className="min-w-0 flex-1 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#526A80] dark:text-[#8FA3B8]">
              <MapPin className="w-3.5 h-3.5 text-[#0E7C86] dark:text-[#2CC2CE] shrink-0" />
              <span>{PROFILE_LINKS.location[lang]}</span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-[clamp(2.1rem,4.5vw,3.35rem)] font-bold leading-[1.08] tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
                {PROFILE_LINKS.displayName}
              </h1>
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0E7C86] dark:text-[#2CC2CE]">
                {t.hero.roleTitle}
              </p>
              <p className="font-mono text-xs sm:text-sm text-[#334E68] dark:text-[#C5D3E2] leading-relaxed">
                {t.hero.stackLine}
              </p>
            </div>

            <p className="text-base sm:text-[17px] leading-[1.65] text-[#334E68] dark:text-[#C5D3E2] max-w-[62ch]">
              {t.hero.summary}
            </p>

            {/* Primary Actions: Ver projetos, Baixar currículo, LinkedIn */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projetos"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-[#0E7C86] hover:bg-[#0A626B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={PROFILE_LINKS.cvPdf}
                target="_blank"
                rel="noopener noreferrer"
                download="Curriculo-Eduardo-Guimaraes.pdf"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0B1D33] dark:text-[#F1F5F9] bg-white dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] hover:border-[#0E7C86] dark:hover:border-[#2CC2CE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
              >
                <FileDown className="w-4 h-4 shrink-0 text-[#0E7C86] dark:text-[#2CC2CE]" />
                <span>{t.hero.ctaResume}</span>
              </a>

              <a
                href={PROFILE_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
              >
                <span>{t.hero.ctaLinkedin}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Dedicated Portrait Slot */}
          <ProfilePortrait lang={lang} />
        </div>

        {/* Full-Width Quantitative Production Proof Bar */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#DCE5EA] dark:border-[#22344A]">
          <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {t.hero.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`bg-white dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-xl p-4 sm:p-5 shadow-xs ${
                  idx === t.hero.metrics.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <dt className="text-xs sm:text-[13px] font-medium text-[#526A80] dark:text-[#8FA3B8] mt-1 order-2">
                  {metric.label}
                </dt>
                <dd className="font-mono text-2xl sm:text-[26px] font-bold tracking-tight text-[#0E7C86] dark:text-[#2CC2CE] tabular-nums">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
