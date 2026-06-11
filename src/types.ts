export interface NavItem {
  label: string;
  path: string;
}

export type Theme = 'dark' | 'light';

export interface SkillItem {
  name: string;
  category: 'design' | 'frontend' | 'tools';
  percentage: number;
  iconName: string;
  color: string;
}

export interface Metric {
  label: string;
  value: string;
  suffix?: string;
}

export interface Milestone {
  year: string;
  role: string;
  company: string;
  description: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
  metrics?: string;
}
