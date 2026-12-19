export type Lang = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectCategory = 'all' | 'production-web' | 'integrations';

export interface ProjectScreenshot {
  id: string;
  src: string;
  module: LocalizedText;
  caption: LocalizedText;
  alt: LocalizedText;
}

export interface DiagramNode {
  id: string;
  step: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  layer: LocalizedText;
  detail: LocalizedText;
  technologies: string[];
}

export interface ProjectMetric {
  value: LocalizedText;
  label: LocalizedText;
}

export interface ProjectCase {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  metrics?: ProjectMetric[];
  problem: LocalizedText;
  solution: LocalizedText;
  result: LocalizedText;
  stack: string[];
  note?: LocalizedText;
  mediaType: 'screenshots' | 'hybrid' | 'diagram';
  screenshots?: ProjectScreenshot[];
  diagramTitle?: LocalizedText;
  diagramSubtitle?: LocalizedText;
  diagramNodes?: DiagramNode[];
}

export type SkillLevel = 'core' | 'practical' | 'complementary';

export interface SkillItem {
  name: LocalizedText;
  level: SkillLevel;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location?: string;
  role: LocalizedText;
  period: LocalizedText;
  compact?: boolean;
  summary?: LocalizedText;
  results?: LocalizedText[];
  responsibilities?: LocalizedText[];
}

export interface LightboxSession {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
}
