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

const CATEGORIES: ProjectCategory[] = ['all', 'production-web', 'integrations'];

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
    <article className="bg-white dark:bg-[#111C2B] border border-[#DCE5EA] dark:border-[#22344A] rounded-2xl overflow-hidden shadow-xs">
      <div className="grid lg:grid-cols-12 items-stretch">
        {/* Case Narrative: Problem -> Solution -> Result */}
        <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between gap-6 min-w-0">
          <div className="space-y-4">
            <p className="text-xs text-[#526A80] dark:text-[#8FA3B8]">
              <span className="font-mono font-semibold text-[#0E7C86] dark:text-[#2CC2CE] tabular-nums mr-2">
                {project.index}
              </span>
              {project.categoryLabel[lang]}
            </p>

            <div className="space-y-2">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
                {project.title[lang]}
              </h3>
              <p className="text-sm sm:text-[15px] leading-relaxed text-[#334E68] dark:text-[#C5D3E2]">
                {project.summary[lang]}
              </p>
            </div>

            {/* Verified Production Metrics (for Flagship Labor Documents Platform) */}
            {project.metrics && project.metrics.length > 0 && (
              <dl className="grid grid-cols-3 gap-3 py-3.5 border-y border-[#DCE5EA] dark:border-[#22344A]">
                {project.metrics.map((item) => (
                  <div key={item.label.pt} className="min-w-0">
                    <dd className="font-mono text-lg sm:text-xl font-bold text-[#0E7C86] dark:text-[#2CC2CE] tabular-nums">
                      {item.value[lang]}
                    </dd>
                    <dt className="text-[11px] sm:text-xs text-[#526A80] dark:text-[#8FA3B8] leading-snug mt-0.5">
                      {item.label[lang]}
                    </dt>
                  </div>
                ))}
              </dl>
            )}

            {/* Problem -> Solution -> Result */}
            <div className="space-y-3.5 pt-2">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  {t.projects.problemLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#334E68] dark:text-[#C5D3E2]">
                  {project.problem[lang]}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0B1D33] dark:text-[#F1F5F9]">
                  {t.projects.solutionLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#334E68] dark:text-[#C5D3E2]">
                  {project.solution[lang]}
                </p>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-bold text-[#0E7C86] dark:text-[#2CC2CE]">
                  {t.projects.resultLabel}
                </p>
                <p className="text-sm leading-relaxed text-[#0B1D33] dark:text-[#F1F5F9]">
                  {project.result[lang]}
                </p>
              </div>
            </div>

            {project.note && (
              <p className="text-xs leading-relaxed text-[#526A80] dark:text-[#8FA3B8] pt-2 border-t border-[#DCE5EA]/80 dark:border-[#22344A]/80">
                {project.note[lang]}
              </p>
            )}
          </div>

          {/* Unboxed Technologies Line */}
          <div className="pt-4 border-t border-[#DCE5EA] dark:border-[#22344A]">
            <p className="text-xs text-[#526A80] dark:text-[#8FA3B8] leading-relaxed">
              <span className="font-semibold text-[#0B1D33] dark:text-[#F1F5F9] mr-2">
                {t.projects.stackLabel}:
              </span>
              {project.stack.join(' • ')}
            </p>
          </div>
        </div>

        {/* Visual Evidence: Real Screens or Interactive Architecture Diagram */}
        <div className="lg:col-span-6 flex flex-col min-w-0">
          {project.mediaType === 'hybrid' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 sm:px-5 py-3 border-t lg:border-t-0 lg:border-l border-b border-[#DCE5EA] dark:border-[#22344A] bg-[#EEF3F6]/70 dark:bg-[#162436]/70">
              <div className="inline-flex items-center p-0.5 rounded-lg bg-white dark:bg-[#0B131E] border border-[#DCE5EA] dark:border-[#22344A]">
                <button
                  type="button"
                  onClick={() => setHybridMode('screenshots')}
                  aria-pressed={hybridMode === 'screenshots'}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    hybridMode === 'screenshots'
                      ? 'bg-[#0E7C86] text-white'
                      : 'text-[#334E68] dark:text-[#C5D3E2] hover:text-[#0B1D33] dark:hover:text-white'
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
                      ? 'bg-[#0E7C86] text-white'
                      : 'text-[#334E68] dark:text-[#C5D3E2] hover:text-[#0B1D33] dark:hover:text-white'
                  }`}
                >
                  {t.projects.viewArchitecture}
                </button>
              </div>

              {hybridMode === 'screenshots' && (
                <button
                  type="button"
                  onClick={handleOpenFullscreen}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE] hover:underline whitespace-nowrap"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{t.projects.openFullscreen}</span>
                </button>
              )}
            </div>
          )}

          {showScreenshots && activeShot ? (
            <div className="flex-1 flex flex-col bg-[#F7F9FA] dark:bg-[#0D1623] border-t lg:border-t-0 lg:border-l border-[#DCE5EA] dark:border-[#22344A]">
              {project.mediaType !== 'hybrid' && (
                <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-[#DCE5EA] dark:border-[#22344A] bg-white/80 dark:bg-[#111C2B]/90">
                  <p className="text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9] truncate">
                    {activeShot.module[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={handleOpenFullscreen}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[#0B1D33] dark:text-[#F1F5F9] bg-white dark:bg-[#0B131E] border border-[#DCE5EA] dark:border-[#22344A] hover:border-[#0E7C86] dark:hover:border-[#2CC2CE] rounded-lg transition-colors whitespace-nowrap shrink-0"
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
                className="group relative flex-1 min-h-[220px] sm:min-h-[280px] w-full overflow-hidden bg-[#E8EEF2] dark:bg-[#0B131E] text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0E7C86]"
              >
                <ResilientImage
                  src={activeShot.src}
                  alt={activeShot.alt[lang]}
                  fallbackTitle={activeShot.module[lang]}
                  className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
                />
              </button>

              <div className="px-4 sm:px-5 py-4 border-t border-[#DCE5EA] dark:border-[#22344A] bg-white/90 dark:bg-[#111C2B] space-y-3">
                <p className="text-xs sm:text-sm leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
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
                            ? 'bg-[#0E7C86] text-white'
                            : 'bg-[#EEF3F6] dark:bg-[#162436] text-[#334E68] dark:text-[#C5D3E2] hover:text-[#0B1D33] dark:hover:text-white'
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
      className="py-16 lg:py-20 border-b border-[#DCE5EA] dark:border-[#22344A] bg-[#F7F9FA] dark:bg-[#0B131E]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-semibold text-[#0E7C86] dark:text-[#2CC2CE]">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1D33] dark:text-[#F1F5F9]">
              {t.projects.title}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#526A80] dark:text-[#8FA3B8]">
              {t.projects.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.projects.eyebrow}
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EEF3F6] dark:bg-[#162436] border border-[#DCE5EA] dark:border-[#22344A] self-start md:self-end"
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
                      ? 'bg-white dark:bg-[#0B131E] text-[#0B1D33] dark:text-[#F1F5F9] shadow-xs'
                      : 'text-[#334E68] dark:text-[#8FA3B8] hover:text-[#0B1D33] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {t.projects.filters[category]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-7">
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
