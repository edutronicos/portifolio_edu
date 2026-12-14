import { useState } from 'react';
import { FileDown, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang, Theme } from '../types/portfolio';

interface HeaderProps {
  lang: Lang;
  theme: Theme;
  onLangChange: (lang: Lang) => void;
  onThemeChange: (theme: Theme) => void;
}

export function Header({
  lang,
  theme,
  onLangChange,
  onThemeChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = UI_COPY[lang];

  const navItems = [
    { href: '#projetos', label: t.nav.projects },
    { href: '#cloud', label: t.nav.cloud },
    { href: '#competencias', label: t.nav.skills },
    { href: '#experiencia', label: t.nav.experience },
    { href: '#contato', label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFB]/95 dark:bg-[#0B0F17]/95 backdrop-blur-md border-b border-[#E2E7EE] dark:border-[#232D3F]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#topo"
          className="font-display text-lg font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          Douglas Eduardo
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569] dark:text-[#94A3B8]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0F172A] dark:hover:text-[#F8FAFC] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#2563EB] dark:after:bg-[#3B82F6] hover:after:w-full after:transition-all after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo_Douglas_Eduardo_Guimaraes.pdf"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <FileDown className="w-4 h-4 shrink-0" />
            <span>{t.nav.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E2E7EE] dark:border-[#232D3F] text-[#0F172A] dark:text-[#F8FAFC] hover:bg-[#F3F5F8] dark:hover:bg-[#182030] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E7EE] dark:border-[#232D3F] bg-[#FFFFFF] dark:bg-[#121824] px-5 py-5 space-y-5">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-base font-medium text-[#0F172A] dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-[#E2E7EE] dark:border-[#232D3F] flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center p-1 rounded-lg bg-[#F3F5F8] dark:bg-[#182030]">
              <button
                type="button"
                onClick={() => onLangChange('pt')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  lang === 'pt'
                    ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                PT-BR
              </button>
              <button
                type="button"
                onClick={() => onLangChange('en')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => onThemeChange(theme === 'light' ? 'dark' : 'light')}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border border-[#E2E7EE] dark:border-[#232D3F] text-[#0F172A] dark:text-[#F8FAFC]"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4" />
                  <span>{t.controls.themeDark}</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4" />
                  <span>{t.controls.themeLight}</span>
                </>
              )}
            </button>
          </div>

          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo_Douglas_Eduardo_Guimaraes.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
          >
            <FileDown className="w-4 h-4" />
            <span>{t.nav.downloadCv}</span>
          </a>
        </div>
      )}
    </header>
  );
}
