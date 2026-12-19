import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { UI_COPY } from './data/translations';
import type { Lang, LightboxSession, Theme } from './types/portfolio';

const THEME_STORAGE_KEY = 'eduardo-portfolio-theme';
const LANG_STORAGE_KEY = 'eduardo-portfolio-lang';

function readInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function readInitialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const [lang, setLang] = useState<Lang>(readInitialLang);
  const [lightboxSession, setLightboxSession] =
    useState<LightboxSession | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const copy = UI_COPY[lang];
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    document.title = copy.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', copy.metaDescription);
    }

    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Ensure direct hash URLs (/#projetos, /#competencias, /#experiencia, /#contato) scroll cleanly on load
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const targetId = hash.slice(1);
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxSession(null);
  }, []);

  const handleSelectLightboxIndex = useCallback((index: number) => {
    setLightboxSession((prev) =>
      prev ? { ...prev, activeIndex: index } : null
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FA] text-[#0B1D33] dark:bg-[#0B131E] dark:text-[#F1F5F9] overflow-x-clip transition-colors duration-150">
      <Header
        lang={lang}
        theme={theme}
        onLangChange={setLang}
        onThemeChange={setTheme}
      />

      <main className="flex-1">
        <HeroSection lang={lang} />

        <AboutSection lang={lang} />

        <ProjectsSection lang={lang} onOpenLightbox={setLightboxSession} />

        <SkillsSection lang={lang} />

        <ExperienceSection lang={lang} />

        <EducationSection lang={lang} />

        <ContactSection lang={lang} />
      </main>

      <Footer lang={lang} />

      <LightboxModal
        session={lightboxSession}
        lang={lang}
        onClose={handleCloseLightbox}
        onSelectIndex={handleSelectLightboxIndex}
      />
    </div>
  );
}
