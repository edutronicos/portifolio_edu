import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import type { Lang, LightboxSession } from '../types/portfolio';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  session: LightboxSession | null;
  lang: Lang;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  session,
  lang,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const t = UI_COPY[lang];

  useEffect(() => {
    if (!session) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && session.screenshots.length > 1) {
        onSelectIndex((session.activeIndex + 1) % session.screenshots.length);
      } else if (event.key === 'ArrowLeft' && session.screenshots.length > 1) {
        onSelectIndex(
          (session.activeIndex - 1 + session.screenshots.length) %
            session.screenshots.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [session, onClose, onSelectIndex]);

  if (!session) return null;

  const activeScreen = session.screenshots[session.activeIndex];
  const hasMultiple = session.screenshots.length > 1;

  const goPrev = () => {
    onSelectIndex(
      (session.activeIndex - 1 + session.screenshots.length) %
        session.screenshots.length
    );
  };

  const goNext = () => {
    onSelectIndex((session.activeIndex + 1) % session.screenshots.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${session.projectTitle} — ${activeScreen.module[lang]}`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0B0F17]/95 backdrop-blur-sm text-[#F8FAFC]"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <p className="text-xs text-[#94A3B8] truncate">{session.projectTitle}</p>
          <p className="text-sm sm:text-base font-semibold text-white truncate">
            {activeScreen.module[lang]}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <span className="font-mono text-xs text-[#94A3B8] tabular-nums">
            {session.activeIndex + 1} / {session.screenshots.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center p-4 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {hasMultiple && (
          <button
            type="button"
            onClick={goPrev}
            aria-label={t.lightbox.previous}
            className="absolute left-3 sm:left-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B0F17]/80 hover:bg-[#2563EB] border border-white/15 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div className="max-w-6xl max-h-full w-full h-full flex items-center justify-center">
          <ResilientImage
            src={activeScreen.src}
            alt={activeScreen.alt[lang]}
            fallbackTitle={activeScreen.module[lang]}
            className="max-h-full max-w-full object-contain rounded-xl border border-white/10 shadow-2xl bg-[#121824]"
          />
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={goNext}
            aria-label={t.lightbox.next}
            className="absolute right-3 sm:right-6 z-10 inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#0B0F17]/80 hover:bg-[#2563EB] border border-white/15 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Caption & Thumbnail Selector */}
      <div
        className="px-5 sm:px-8 py-4 border-t border-white/10 bg-[#0B0F17]/90 space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#CBD5E1] leading-relaxed">
            {activeScreen.caption[lang]}
          </p>
          <p className="text-xs text-[#64748B] shrink-0 hidden md:block">
            {t.lightbox.keyboardHint}
          </p>
        </div>

        {hasMultiple && (
          <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto pb-1">
            {session.screenshots.map((shot, idx) => (
              <button
                key={shot.id}
                type="button"
                onClick={() => onSelectIndex(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
                  idx === session.activeIndex
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-white/10 text-[#CBD5E1] hover:bg-white/20'
                }`}
              >
                <span className="font-mono opacity-75 mr-1.5 tabular-nums">
                  0{idx + 1}
                </span>
                {shot.module[lang]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
