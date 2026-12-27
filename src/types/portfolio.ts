export type ProjectCategory = 'affiches' | 'carrousels' | 'motion';

export type MediaType = 'image' | 'video';

export interface MediaItem {
  id: string;
  src: string;
  type: MediaType;
  title: string;
  caption?: string;
}

export interface ProjectFolder {
  id: string;
  slug?: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  client: string;
  tools: ('Ps' | 'Ai' | 'Ae' | 'Pr')[];
  description: string;
  isCarousel?: boolean;
  isSeamlessCarousel?: boolean;
  folderTheme?: 'dark' | 'light';
  sortOrder?: number;
  items: MediaItem[];
}

export interface LogoShowcaseItem {
  id: string;
  name: string;
  client: string;
  sector: string;
  year: string;
  imageUrl: string;
  imageUrlLight?: string | null;
  defaultBg: 'dark' | 'light';
  description: string;
  sortOrder?: number;
}
