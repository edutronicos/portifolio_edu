import { useCallback, useEffect, useState } from 'react';
import { CloudSection } from './components/CloudSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LightboxModal } from './components/LightboxModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { Lang, LightboxSession, Theme } from './types/portfolio';

const THEME_STORAGE_KEY = 'douglas-portfolio-theme';
const LANG_STORAGE_KEY = 'douglas-portfolio-lang';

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
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleCloseLightbox = useCallback(() => {
    setLightboxSession(null);
  }, []);

  const handleSelectLightboxIndex = useCallback((index: number) => {
    setLightboxSession((prev) =>
      prev ? { ...prev, activeIndex: index } : null
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB] text-[#0F172A] dark:bg-[#0B0F17] dark:text-[#F8FAFC] transition-colors duration-150">
      <Header
        lang={lang}
        theme={theme}
        onLangChange={setLang}
        onThemeChange={setTheme}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          theme={theme}
          onLangChange={setLang}
          onThemeChange={setTheme}
          onOpenLightbox={setLightboxSession}
        />

        <ProjectsSection lang={lang} onOpenLightbox={setLightboxSession} />

        <CloudSection lang={lang} />

        <SkillsSection lang={lang} />

        <ExperienceSection lang={lang} />

        <ContactSection lang={lang} />
      </main>

      <Footer
        lang={lang}
        theme={theme}
        onLangChange={setLang}
        onThemeChange={setTheme}
      />

      <LightboxModal
        session={lightboxSession}
        lang={lang}
        onClose={handleCloseLightbox}
        onSelectIndex={handleSelectLightboxIndex}
      />
    </div>
  );
}
