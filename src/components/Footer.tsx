import { ArrowUp, Moon, Sun } from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang, Theme } from '../types/portfolio';

interface FooterProps {
  lang: Lang;
  theme: Theme;
  onLangChange: (lang: Lang) => void;
  onThemeChange: (theme: Theme) => void;
}

export function Footer({
  lang,
  theme,
  onLangChange,
  onThemeChange,
}: FooterProps) {
  const t = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E2E7EE] dark:border-[#232D3F] bg-white dark:bg-[#0E131D]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {t.footer.rights}{' '}
            <span className="font-mono font-normal text-xs text-[#64748B] dark:text-[#94A3B8] ml-1.5 tabular-nums">
              © {year}
            </span>
          </p>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
            {t.footer.builtFor}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors"
          >
            CV PDF
          </a>

          <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
            ·
          </span>

          <button
            type="button"
            onClick={() => onLangChange(lang === 'pt' ? 'en' : 'pt')}
            className="font-mono hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>

          <button
            type="button"
            onClick={() => onThemeChange(theme === 'light' ? 'dark' : 'light')}
            className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" />
                <span>{t.controls.themeDark}</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" />
                <span>{t.controls.themeLight}</span>
              </>
            )}
          </button>

          <a
            href="#topo"
            className="inline-flex items-center gap-1 text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
