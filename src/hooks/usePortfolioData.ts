import { useCallback, useEffect, useState } from 'react';
import { PORTFOLIO_PROJECTS } from '../data/projects';
import { supabase } from '../lib/supabase';
import type { LogoShowcaseItem, ProjectFolder } from '../types/portfolio';

const DEFAULT_LOGOS: LogoShowcaseItem[] = [
  {
    id: 'nani-default',
    name: 'Nani.',
    client: 'Nani Studio',
    sector: 'Direction Artistique & Design',
    year: '2026',
    imageUrl: '/brand/nani-logo-dark.png',
    imageUrlLight: '/brand/nani-logo-light.png',
    defaultBg: 'dark',
    description:
      'Identité personnelle de Nani : typographie géométrique audacieuse associée à un losange rouge dynamique.',
  },
];

interface DbProjectItem {
  id: string;
  src: string;
  type: 'image' | 'video';
  title: string;
  sort_order: number;
}

interface DbProject {
  id: string;
  slug: string;
  index_label: string;
  title: string;
  subtitle: string;
  category: 'affiches' | 'carrousels' | 'motion';
  year: string;
  client: string;
  tools: ('Ps' | 'Ai' | 'Ae' | 'Pr')[];
  description: string;
  is_carousel: boolean;
  is_seamless_carousel: boolean;
  folder_theme: 'dark' | 'light';
  sort_order: number;
  project_items: DbProjectItem[];
}

interface DbLogo {
  id: string;
  name: string;
  client: string;
  sector: string;
  year: string;
  image_url: string;
  image_url_light: string | null;
  default_bg: 'dark' | 'light';
  description: string;
  sort_order: number;
}

export function usePortfolioData() {
  const [projects, setProjects] = useState<ProjectFolder[]>(PORTFOLIO_PROJECTS);
  const [logos, setLogos] = useState<LogoShowcaseItem[]>(DEFAULT_LOGOS);
  const [loading, setLoading] = useState<boolean>(Boolean(supabase));

  const fetchAll = useCallback(async () => {
    if (!supabase) return;

    try {
      const [projectsRes, logosRes] = await Promise.all([
        supabase
          .from('projects')
          .select(
            'id, slug, index_label, title, subtitle, category, year, client, tools, description, is_carousel, is_seamless_carousel, folder_theme, sort_order, project_items(id, src, type, title, sort_order)'
          )
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
        supabase
          .from('logos')
          .select('id, name, client, sector, year, image_url, image_url_light, default_bg, description, sort_order')
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true }),
      ]);

      if (!projectsRes.error && projectsRes.data && projectsRes.data.length > 0) {
        const mapped: ProjectFolder[] = (projectsRes.data as unknown as DbProject[]).map((p) => ({
          id: p.id,
          slug: p.slug,
          index: p.index_label,
          title: p.title,
          subtitle: p.subtitle,
          category: p.category,
          year: p.year,
          client: p.client,
          tools: p.tools ?? ['Ps'],
          description: p.description,
          isCarousel: p.is_carousel,
          isSeamlessCarousel: p.is_seamless_carousel,
          folderTheme: p.folder_theme,
          sortOrder: p.sort_order,
          items: [...(p.project_items ?? [])]
            .sort((a, b) => a.sort_order - b.sort_order)
            .map((item) => ({
              id: item.id,
              src: item.src,
              type: item.type,
              title: item.title,
            })),
        }));
        setProjects(mapped);
      }

      if (!logosRes.error && logosRes.data && logosRes.data.length > 0) {
        const mappedLogos: LogoShowcaseItem[] = (logosRes.data as DbLogo[]).map((l) => ({
          id: l.id,
          name: l.name,
          client: l.client,
          sector: l.sector,
          year: l.year,
          imageUrl: l.image_url,
          imageUrlLight: l.image_url_light,
          defaultBg: l.default_bg,
          description: l.description,
          sortOrder: l.sort_order,
        }));
        setLogos(mappedLogos);
      }
    } catch {
      // Fallback gracefully to bundled local data
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    if (!supabase) return;
    Promise.resolve().then(() => {
      if (active) void fetchAll();
    });
    return () => {
      active = false;
    };
  }, [fetchAll]);

  return { projects, logos, loading, refresh: fetchAll };
}
