export type ProjectCategory =
  | 'Product Design'
  | 'Engineering'
  | 'Design Systems'
  | 'Brand & Visual';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  client: string;
  role: string;
  timeline: string;
  summary: string;
  challenge: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  imageUrl: string;
  imageAlt: string;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
  metrics: ProjectMetric[];
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string;
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  impact: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export interface RecognitionItem {
  year: string;
  title: string;
  issuer: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface PortfolioData {
  brandName: string;
  fullName: string;
  roleLine: string;
  location: string;
  availability: string;
  heroHeadline: string;
  heroLead: string;
  heroImageUrl: string;
  heroImageAlt: string;
  email: string;
  aboutQuote: string;
  aboutBio: string;
  aboutSecondary: string;
  metrics: MetricItem[];
  capabilities: CapabilityItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  testimonial: TestimonialItem;
  recognition: RecognitionItem[];
  socials: SocialLink[];
}
