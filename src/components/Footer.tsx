import { ArrowUp } from 'lucide-react';
import { PROFILE_LINKS, UI_COPY } from '../data/translations';
import type { Lang } from '../types/portfolio';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  const t = UI_COPY[lang];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DCE5EA] dark:border-[#22344A] bg-white dark:bg-[#0E1724]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1">
          <p className="font-display text-sm font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
            {PROFILE_LINKS.fullName}{' '}
            <span className="font-mono font-normal text-xs text-[#526A80] dark:text-[#8FA3B8] ml-1.5 tabular-nums">
              © {year}
            </span>
          </p>
          <p className="text-xs text-[#526A80] dark:text-[#8FA3B8]">
            {t.footer.positioning} · {PROFILE_LINKS.location[lang]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#334E68] dark:text-[#C5D3E2]">
          <a
            href={PROFILE_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE_LINKS.cvPdf}
            target="_blank"
            rel="noopener noreferrer"
            download="Curriculo-Eduardo-Guimaraes.pdf"
            className="hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
          >
            {t.footer.resumeLabel}
          </a>
          <a
            href="#topo"
            className="inline-flex items-center gap-1 text-[#0B1D33] dark:text-[#F1F5F9] hover:text-[#0E7C86] dark:hover:text-[#2CC2CE] transition-colors"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
