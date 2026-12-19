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
    { href: '#competencias', label: t.nav.skills },
    { href: '#experiencia', label: t.nav.experience },
    { href: '#contato', label: t.nav.contact },
  ];

  const nextLang: Lang = lang === 'pt' ? 'en' : 'pt';
  const nextTheme: Theme = theme === 'light' ? 'dark' : 'light';

  return (
    <header className="sticky top-0 z-40 bg-[#F7F9FA]/95 dark:bg-[#0B131E]/95 backdrop-blur-md border-b border-[#DCE5EA] dark:border-[#22344A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#topo"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C86]"
        >
          {PROFILE_LINKS.displayName}
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#334E68] dark:text-[#C5D3E2]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0E7C86]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* Single Language Toggle (PT / EN) */}
          <button
            type="button"
            onClick={() => onLangChange(nextLang)}
            aria-label={t.controls.languageLabel}
            className="inline-flex items-center justify-center h-9 px-2.5 text-xs font-mono font-semibold rounded-lg border border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#111C2B] text-[#0B1D33] dark:text-[#F1F5F9] hover:border-[#0E7C86] dark:hover:border-[#2CC2CE] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>

          {/* Single Theme Toggle (Light / Dark) */}
          <button
            type="button"
            onClick={() => onThemeChange(nextTheme)}
            aria-label={
              theme === 'light' ? t.controls.themeToDark : t.controls.themeToLight
            }
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#111C2B] text-[#0B1D33] dark:text-[#F1F5F9] hover:border-[#0E7C86] dark:hover:border-[#2CC2CE] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          {/* Primary Resume Button */}
          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Eduardo-Guimaraes.pdf"
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3.5 text-xs sm:text-sm font-semibold text-white bg-[#0E7C86] hover:bg-[#0A626B] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
          >
            <FileDown className="w-3.5 h-3.5 shrink-0" />
            <span>{t.nav.resume}</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#111C2B] text-[#0B1D33] dark:text-[#F1F5F9] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E7C86]"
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
        <div className="md:hidden border-t border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#111C2B] px-4 py-4 space-y-3 shadow-sm">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] border-b border-[#DCE5EA]/60 dark:border-[#22344A]/60 last:border-b-0 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Eduardo-Guimaraes.pdf"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-[#0E7C86] hover:bg-[#0A626B] rounded-lg transition-colors"
          >
            <FileDown className="w-4 h-4" />
            <span>{t.nav.resume} (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
