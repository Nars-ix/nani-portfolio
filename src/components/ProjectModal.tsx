import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import type { ProjectFolder } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectFolder | null;
  onClose: () => void;
}

type ViewMode = 'carousel' | 'seamless' | 'grid';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>('carousel');

  useEffect(() => {
    if (!project) return;
    setActiveIndex(0);
    setViewMode(project.isSeamlessCarousel ? 'seamless' : 'carousel');
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.items.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + project.items.length) % project.items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeItem = project.items[activeIndex] ?? project.items[0];
  const hasMultipleImages =
    project.items.length > 1 && project.items.every((i) => i.type === 'image');

  const goNext = () => setActiveIndex((prev) => (prev + 1) % project.items.length);
  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + project.items.length) % project.items.length);

  return (
    <AnimatePresence>
      <motion.div
        key="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-3 backdrop-blur-xl sm:p-6"
        onClick={onClose}
      >
        <motion.div
          key="modal-panel"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 20 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0C0C0C] text-white shadow-2xl"
        >
          {/* Top Studio Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3.5">
              <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-xs font-semibold text-white/80">
                {project.index}
              </span>
              <div>
                <h2 className="font-display text-lg font-bold tracking-tight sm:text-xl">
                  {project.title}
                </h2>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                  {project.client} · {project.year} · {project.tools.join(' / ')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {hasMultipleImages && (
                <div className="flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('carousel')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      viewMode === 'carousel'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Focus</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('seamless')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      viewMode === 'seamless'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    <Layers className="h-3 w-3" />
                    <span>Carrousel</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    <Grid2X2 className="h-3 w-3" />
                    <span>Grille</span>
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le dossier"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Main Viewport */}
          <div className="relative flex-1 overflow-y-auto bg-[#060606] p-4 sm:p-6">
            {/* MODE 1: SEAMLESS CAROUSEL STRIP (Instagram/TikTok continuous swipe feel) */}
            {viewMode === 'seamless' && hasMultipleImages && (
              <div className="flex h-full flex-col justify-center">
                <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
                  <span>Faites défiler horizontalement — Carrousel continu</span>
                  <span>{project.items.length} slides</span>
                </div>
                <div className="flex snap-x snap-mandatory gap-0 overflow-x-auto rounded-2xl border border-white/10 bg-black pb-2">
                  {project.items.map((item, idx) => (
                    <div
                      key={item.id}
                      onClick={() => {
                        setActiveIndex(idx);
                        setViewMode('carousel');
                      }}
                      className="relative h-[58vh] flex-shrink-0 cursor-zoom-in snap-center"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-auto object-contain"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono text-[10px] text-white/80 backdrop-blur-sm">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODE 2: GRID VARIATIONS VIEW */}
            {viewMode === 'grid' && hasMultipleImages && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.items.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ y: -4 }}
                    onClick={() => {
                      setActiveIndex(idx);
                      setViewMode('carousel');
                    }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] text-left"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-black">
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="truncate font-mono text-xs text-white/80">
                        {item.title}
                      </span>
                      <span className="font-mono text-[10px] text-white/40">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            )}

            {/* MODE 3: FOCUS VIEW (Single Image / Video / PDF with Prev/Next) */}
            {(viewMode === 'carousel' || !hasMultipleImages) && activeItem && (
              <div className="relative flex h-full min-h-[55vh] flex-col items-center justify-center">
                {activeItem.type === 'image' && (
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeItem.id}
                      src={activeItem.src}
                      alt={activeItem.title}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
                    />
                  </AnimatePresence>
                )}

                {activeItem.type === 'video' && (
                  <div className="flex w-full max-w-4xl flex-col items-center">
                    <video
                      key={activeItem.id}
                      src={activeItem.src}
                      controls
                      autoPlay
                      loop
                      playsInline
                      className="max-h-[64vh] w-full rounded-2xl border border-white/15 bg-black object-contain shadow-2xl"
                    />
                  </div>
                )}

                {/* Prev / Next Navigation Controls */}
                {project.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Élément précédent"
                      className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-black sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Élément suivant"
                      className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white hover:text-black sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            )}
          </div>

          {/* Bottom Metadata & Thumbnail Strip */}
          <div className="flex flex-col gap-3 border-t border-white/10 bg-[#0A0A0A] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
            <p className="max-w-xl text-xs leading-relaxed text-white/65">
              {project.description}
            </p>

            {project.items.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto py-1">
                {project.items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      if (viewMode === 'grid') setViewMode('carousel');
                    }}
                    className={`relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg border transition-all ${
                      idx === activeIndex
                        ? 'border-white ring-1 ring-white scale-105'
                        : 'border-white/15 opacity-50 hover:opacity-90'
                    }`}
                  >
                    {item.type === 'image' ? (
                      <img
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#181818] font-mono text-[9px] uppercase text-white">
                        VID
                      </div>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
