import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  FileText,
  Maximize2,
  Moon,
  Sun,
} from 'lucide-react';
import { HERO_FEATURED_SCREENS } from '../data/projects';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang, LightboxSession, Theme } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Lang;
  theme: Theme;
  onLangChange: (lang: Lang) => void;
  onThemeChange: (theme: Theme) => void;
  onOpenLightbox: (session: LightboxSession) => void;
}

export function HeroSection({
  lang,
  theme,
  onLangChange,
  onThemeChange,
  onOpenLightbox,
}: HeroSectionProps) {
  const [activePreview, setActivePreview] = useState(0);
  const t = UI_COPY[lang];
  const currentScreen = HERO_FEATURED_SCREENS[activePreview];

  const handleExpandPreview = () => {
    onOpenLightbox({
      projectTitle: t.hero.previewCaption,
      screenshots: HERO_FEATURED_SCREENS,
      activeIndex: activePreview,
    });
  };

  return (
    <section
      id="topo"
      className="border-b border-[#E2E7EE] dark:border-[#232D3F] bg-[#FAFAFB] dark:bg-[#0B0F17]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-16 lg:pb-20">
        {/* Utility Preference Strip: Language (PT/EN) & Theme (Light/Dark) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-[#E2E7EE] dark:border-[#232D3F]">
          <p className="text-xs sm:text-sm font-medium text-[#475569] dark:text-[#94A3B8]">
            {t.hero.kicker}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.controls.languageLabel}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F3F5F8] dark:bg-[#182030] border border-[#E2E7EE] dark:border-[#232D3F]"
            >
              <button
                type="button"
                onClick={() => onLangChange('pt')}
                aria-pressed={lang === 'pt'}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  lang === 'pt'
                    ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                PT
              </button>
              <button
                type="button"
                onClick={() => onLangChange('en')}
                aria-pressed={lang === 'en'}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                }`}
              >
                EN
              </button>
            </div>

            <div
              role="group"
              aria-label={t.controls.themeLabel}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F3F5F8] dark:bg-[#182030] border border-[#E2E7EE] dark:border-[#232D3F]"
            >
              <button
                type="button"
                onClick={() => onThemeChange('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  theme === 'light'
                    ? 'bg-white text-[#0F172A] shadow-xs'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                <Sun className="w-3.5 h-3.5 shrink-0" />
                <span>{t.controls.themeLight}</span>
              </button>
              <button
                type="button"
                onClick={() => onThemeChange('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  theme === 'dark'
                    ? 'bg-[#0B0F17] text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Moon className="w-3.5 h-3.5 shrink-0" />
                <span>{t.controls.themeDark}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Split-Screen Hero */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                Douglas Eduardo Guimarães Pereira
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-[#0F172A] dark:text-[#F8FAFC] max-w-2xl">
                {t.hero.headline}
              </h1>

              <p className="text-base sm:text-[17px] leading-[1.65] text-[#475569] dark:text-[#CBD5E1] max-w-[62ch]">
                {t.hero.lead}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>{t.hero.ctaProjects}</span>
                  <ArrowDownRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={PROFILE_LINKS.cvPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-white dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <FileText className="w-4 h-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span>{t.hero.ctaCv}</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#475569] dark:text-[#94A3B8]">
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <span className="text-[#64748B] dark:text-[#64748B] font-mono text-xs">
                    /edutronicos
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
                  ·
                </span>

                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
                >
                  <span>LinkedIn</span>
                  <span className="text-[#64748B] dark:text-[#64748B] font-mono text-xs">
                    /in/edutronicos
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Real-System Preview Frame */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="flex-1 flex flex-col bg-white dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl overflow-hidden">
              <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-[#F3F5F8]/70 dark:bg-[#182030]/70">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8] truncate">
                    {t.hero.previewCaption}
                  </p>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                    {currentScreen.module[lang]}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleExpandPreview}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-white dark:bg-[#0B0F17] border border-[#E2E7EE] dark:border-[#232D3F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.hero.expandScreen}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleExpandPreview}
                className="group relative flex-1 min-h-[260px] sm:min-h-[320px] w-full overflow-hidden bg-[#F3F5F8] dark:bg-[#0B0F17] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
                aria-label={`${t.hero.expandScreen}: ${currentScreen.module[lang]}`}
              >
                <ResilientImage
                  src={currentScreen.src}
                  alt={currentScreen.alt[lang]}
                  fallbackTitle={currentScreen.module[lang]}
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
                />
              </button>

              <div className="px-5 py-4 border-t border-[#E2E7EE] dark:border-[#232D3F] space-y-3">
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] line-clamp-2">
                  {currentScreen.caption[lang]}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {HERO_FEATURED_SCREENS.map((screen, idx) => (
                    <button
                      key={screen.id}
                      type="button"
                      onClick={() => setActivePreview(idx)}
                      className={`px-2.5 py-2 text-xs font-medium rounded-lg text-left truncate transition-colors duration-150 ${
                        activePreview === idx
                          ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                          : 'bg-[#F3F5F8] dark:bg-[#182030] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span className="font-mono text-[11px] opacity-80 mr-1.5 tabular-nums">
                        0{idx + 1}
                      </span>
                      {screen.module[lang].split('·')[0].trim()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip Below Hero Split */}
        <div className="mt-14 pt-10 border-t border-[#E2E7EE] dark:border-[#232D3F] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.hero.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] tabular-nums">
                {metric.value}
              </p>
              <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {metric.label}
              </p>
              <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
