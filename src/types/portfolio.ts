export type Lang = 'pt' | 'en';
export type Theme = 'light' | 'dark';

export interface LocalizedText {
  pt: string;
  en: string;
}

export type ProjectCategory =
  | 'all'
  | 'corporate'
  | 'ai'
  | 'mobile-aws'
  | 'saas';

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

export interface ProjectCase {
  id: string;
  index: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  year: string;
  role: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  impact: LocalizedText[];
  repositories: string[];
  stack: string[];
  mediaType: 'screenshots' | 'hybrid' | 'diagram';
  screenshots?: ProjectScreenshot[];
  diagramTitle?: LocalizedText;
  diagramSubtitle?: LocalizedText;
  diagramNodes?: DiagramNode[];
  featured?: boolean;
}

export interface CloudServiceSpec {
  name: string;
  role: LocalizedText;
  detail: LocalizedText;
}

export interface CloudPillar {
  id: 'aws' | 'oci' | 'docker';
  name: string;
  regionOrSpec: string;
  tagline: LocalizedText;
  overview: LocalizedText;
  finopsHighlight: LocalizedText;
  services: CloudServiceSpec[];
  topologyNodes: {
    label: string;
    sublabel: LocalizedText;
  }[];
}

export interface SkillItem {
  name: string;
  level?: LocalizedText;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  role: LocalizedText;
  period: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  outcomes?: LocalizedText[];
}

export interface LightboxSession {
  projectTitle: string;
  screenshots: ProjectScreenshot[];
  activeIndex: number;
}
