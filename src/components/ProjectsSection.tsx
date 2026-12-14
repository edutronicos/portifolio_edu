import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { UI_COPY } from '../data/translations';
import type {
  Lang,
  LightboxSession,
  ProjectCase,
  ProjectCategory,
} from '../types/portfolio';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ResilientImage } from './ResilientImage';

interface ProjectsSectionProps {
  lang: Lang;
  onOpenLightbox: (session: LightboxSession) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'all',
  'corporate',
  'ai',
  'mobile-aws',
  'saas',
];

function ProjectShowcaseCard({
  project,
  lang,
  onOpenLightbox,
}: {
  project: ProjectCase;
  lang: Lang;
  onOpenLightbox: (session: LightboxSession) => void;
}) {
  const t = UI_COPY[lang];
  const [activeShotIndex, setActiveShotIndex] = useState(0);
  const [hybridMode, setHybridMode] = useState<'screenshots' | 'diagram'>(
    'screenshots'
  );

  const screenshots = project.screenshots ?? [];
  const activeShot = screenshots[activeShotIndex];

  const showScreenshots =
    (project.mediaType === 'screenshots' ||
      (project.mediaType === 'hybrid' && hybridMode === 'screenshots')) &&
    screenshots.length > 0;

  const handleOpenFullscreen = () => {
    if (screenshots.length === 0) return;
    onOpenLightbox({
      projectTitle: project.title[lang],
      screenshots,
      activeIndex: activeShotIndex,
    });
  };

  return (
    <article className="bg-white dark:bg-[#121824] border border-[#E2E7EE] dark:border-[#232D3F] rounded-2xl overflow-hidden">
      <div className="grid lg:grid-cols-12 items-stretch">
        {/* Left: Case Study Technical Narrative */}
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-7">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span className="font-mono font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                {project.index}
              </span>
              <span aria-hidden="true">/</span>
              <span>{project.categoryLabel[lang]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </div>

            <div className="space-y-2.5">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
                {project.title[lang]}
              </h3>
              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                {project.role[lang]}
              </p>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {project.summary[lang]}
              </p>
            </div>

            {/* Problem & Solution Split */}
            <div className="grid sm:grid-cols-2 gap-5 pt-5 border-t border-[#E2E7EE] dark:border-[#232D3F]">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.projects.problemLabel}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {project.problem[lang]}
                </p>
              </div>
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                  {t.projects.solutionLabel}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {project.solution[lang]}
                </p>
              </div>
            </div>

            {/* Outcomes */}
            <div className="space-y-2 pt-4 border-t border-[#E2E7EE] dark:border-[#232D3F]">
              <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                {t.projects.impactLabel}
              </p>
              <ul className="space-y-1.5">
                {project.impact.map((item, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1] flex items-start gap-2.5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-mono text-[#2563EB] dark:text-[#60A5FA] select-none mt-0.5"
                    >
                      —
                    </span>
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Unboxed Stack & Repositories Footer */}
          <div className="pt-5 border-t border-[#E2E7EE] dark:border-[#232D3F] space-y-2">
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC] mr-2">
                {t.projects.stackLabel}:
              </span>
              {project.stack.join(' · ')}
            </p>
            <p className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              <span className="font-sans font-semibold text-[#0F172A] dark:text-[#F8FAFC] mr-2">
                {t.projects.reposLabel}:
              </span>
              {project.repositories.join(' / ')}
            </p>
          </div>
        </div>

        {/* Right: Real Screenshot Gallery OR Interactive Architecture Diagram */}
        <div className="lg:col-span-6 flex flex-col">
          {project.mediaType === 'hybrid' && (
            <div className="flex items-center justify-between gap-3 px-5 py-3 border-t lg:border-t-0 lg:border-l border-b border-[#E2E7EE] dark:border-[#232D3F] bg-[#F3F5F8]/80 dark:bg-[#182030]/80">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-[#0B0F17] border border-[#E2E7EE] dark:border-[#232D3F]">
                <button
                  type="button"
                  onClick={() => setHybridMode('screenshots')}
                  aria-pressed={hybridMode === 'screenshots'}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    hybridMode === 'screenshots'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {t.projects.viewScreenshots}
                </button>
                <button
                  type="button"
                  onClick={() => setHybridMode('diagram')}
                  aria-pressed={hybridMode === 'diagram'}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    hybridMode === 'diagram'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {t.projects.viewArchitecture}
                </button>
              </div>

              {hybridMode === 'screenshots' && (
                <button
                  type="button"
                  onClick={handleOpenFullscreen}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.projects.openFullscreen}</span>
                </button>
              )}
            </div>
          )}

          {showScreenshots && activeShot ? (
            <div className="flex-1 flex flex-col bg-[#F3F5F8]/70 dark:bg-[#0E141F] border-t lg:border-t-0 lg:border-l border-[#E2E7EE] dark:border-[#232D3F]">
              {project.mediaType !== 'hybrid' && (
                <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-white/70 dark:bg-[#121824]/80">
                  <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                    {activeShot.module[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenFullscreen}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC] bg-white dark:bg-[#0B0F17] border border-[#E2E7EE] dark:border-[#232D3F] hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{t.projects.openFullscreen}</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleOpenFullscreen}
                aria-label={`${t.projects.openFullscreen}: ${activeShot.module[lang]}`}
                className="group relative flex-1 min-h-[260px] sm:min-h-[320px] w-full overflow-hidden bg-[#E9EDF3] dark:bg-[#0B0F17] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2563EB]"
              >
                <ResilientImage
                  src={activeShot.src}
                  alt={activeShot.alt[lang]}
                  fallbackTitle={activeShot.module[lang]}
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
                />
              </button>

              <div className="px-5 py-4 border-t border-[#E2E7EE] dark:border-[#232D3F] bg-white/80 dark:bg-[#121824]/90 space-y-3">
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {activeShot.caption[lang]}
                </p>

                {screenshots.length > 1 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    {screenshots.map((shot, idx) => (
                      <button
                        key={shot.id}
                        type="button"
                        onClick={() => setActiveShotIndex(idx)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                          activeShotIndex === idx
                            ? 'bg-[#2563EB] dark:bg-[#3B82F6] text-white'
                            : 'bg-[#F3F5F8] dark:bg-[#182030] text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                        }`}
                      >
                        <span className="font-mono text-[11px] opacity-80 mr-1.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        {shot.module[lang]}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : project.diagramNodes && project.diagramTitle && project.diagramSubtitle ? (
            <div className="flex-1 flex flex-col">
              <ArchitectureDiagram
                title={project.diagramTitle[lang]}
                subtitle={project.diagramSubtitle[lang]}
                nodes={project.diagramNodes}
                lang={lang}
              />
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ lang, onOpenLightbox }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('all');
  const t = UI_COPY[lang];

  const filteredProjects =
    selectedCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projetos"
      className="py-20 lg:py-24 border-b border-[#E2E7EE] dark:border-[#232D3F] bg-[#FAFAFB] dark:bg-[#0B0F17]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
              {t.projects.title}
            </h2>
            <p className="text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              {t.projects.subtitle}
            </p>
          </div>

          {/* Interactive Filter Bar */}
          <div
            role="tablist"
            aria-label={t.projects.eyebrow}
            className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F3F5F8] dark:bg-[#182030] border border-[#E2E7EE] dark:border-[#232D3F] self-start lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white dark:bg-[#0B0F17] text-[#0F172A] dark:text-[#F8FAFC] shadow-xs'
                      : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {t.projects.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-8">
          {filteredProjects.map((project) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              lang={lang}
              onOpenLightbox={onOpenLightbox}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
