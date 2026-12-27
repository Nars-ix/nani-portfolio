import { useState } from 'react';
import { motion } from 'framer-motion';
import { FolderOpen } from 'lucide-react';
import type { ProjectCategory, ProjectFolder } from '../types/portfolio';
import { InteractiveFolderCard } from './InteractiveFolderCard';

interface FolderArchiveSectionProps {
  projects: ProjectFolder[];
  onOpenProject: (project: ProjectFolder) => void;
}

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'affiches', label: 'Affiches' },
  { value: 'carrousels', label: 'Carrousels' },
  { value: 'motion', label: 'Motion Design' },
];

export function FolderArchiveSection({
  projects,
  onOpenProject,
}: FolderArchiveSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projets"
      className="relative overflow-x-clip bg-[#080808] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
              <FolderOpen className="h-3.5 w-3.5" />
              <span>Archive Interactive</span>
            </div>
            <h2
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 3.75rem)' }}
              className="font-display leading-[1.04] font-extrabold tracking-[-0.03em] break-words"
            >
              MES DOSSIERS PROJETS
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = activeFilter === f.value;
              return (
                <button
                  key={f.value}
                  type="button"
                  onClick={() => setActiveFilter(f.value)}
                  className={`relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    active
                      ? 'text-black font-semibold'
                      : 'border border-white/15 bg-white/[0.03] text-white/70 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Folders Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((project) => (
            <InteractiveFolderCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
