export type Category = 
  | 'llm' 
  | 'video' 
  | 'robotics' 
  | 'agents' 
  | 'opensource' 
  | 'hardware' 
  | 'research';

export type Source = 
  | 'OpenAI' 
  | 'DeepMind' 
  | 'Anthropic' 
  | 'Meta AI' 
  | 'Google' 
  | 'Microsoft' 
  | 'arXiv' 
  | 'GitHub' 
  | 'Hugging Face' 
  | 'Stability AI' 
  | 'Midjourney' 
  | 'Other';

export interface IntelligenceItem {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: Category;
  source: Source;
  author?: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  featured?: boolean;
  url?: string;
  imageUrl?: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  description: string;
  icon: string;
  color: string;
  articleCount: number;
}

export interface DailyBrief {
  date: string;
  items: IntelligenceItem[];
  summary: string;
}

export interface SearchFilters {
  query: string;
  categories: Category[];
  sources: Source[];
  dateRange?: 'today' | 'week' | 'month' | 'all';
}

export interface TOCItem {
  id: string;
  text: string;
  level: number;
}
