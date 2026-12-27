import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Film, Images, Layers } from 'lucide-react';
import type { ProjectFolder } from '../types/portfolio';

interface InteractiveFolderCardProps {
  project: ProjectFolder;
  onOpen: (project: ProjectFolder) => void;
}

const SPRING_FOLDER = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 22,
  mass: 0.85,
};

const CATEGORY_LABELS: Record<ProjectFolder['category'], string> = {
  affiches: 'Affiches',
  carrousels: 'Carrousel',
  motion: 'Motion',
};

const VIDEO_POSTERS: Record<string, string> = {
  '/projects/motion/allo-labo.mp4': '/projects/motion/allo-labo-poster.jpg',
  '/projects/motion/allo-labo-lotion.mp4': '/projects/motion/allo-labo-lotion-poster.jpg',
  '/projects/motion/bankono-motion.mp4': '/projects/motion/bankono-motion-poster.jpg',
};

export function InteractiveFolderCard({ project, onOpen }: InteractiveFolderCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  // Trigger the 3D fan-out automatically on scroll when on mobile/touch screens!
  const isInScrollFocus = useInView(cardRef, {
    margin: '-24% 0px -24% 0px',
    amount: 0.35,
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px), (pointer: coarse)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const isExpanded = isHovered || (isMobileViewport && isInScrollFocus);

  const isLight = project.folderTheme === 'light';
  const previewItems = project.items.slice(0, 4);
  const count = previewItems.length;

  const getFanTransform = (idx: number, total: number) => {
    const spreadX = isMobileViewport ? 34 : 50;
    if (total === 1) {
      return {
        rest: { y: 8, x: 0, rotate: 0, scale: 0.96 },
        open: { y: -70, x: 0, rotate: -3, scale: 1.05 },
      };
    }
    const mid = (total - 1) / 2;
    const offset = idx - mid;
    return {
      rest: {
        y: 8 + Math.abs(offset) * 5,
        x: offset * 18,
        rotate: offset * 3.5,
        scale: 0.94 - Math.abs(offset) * 0.02,
      },
      open: {
        y: -72 + Math.abs(offset) * 14,
        x: offset * spreadX,
        rotate: offset * 10,
        scale: 1.04,
      },
    };
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project);
        }
      }}
      className="group relative flex w-full cursor-pointer flex-col pt-16 outline-none select-none"
    >
      {/* 3D Folder Assembly */}
      <div className="perspective-1200 relative mx-auto h-[256px] w-full max-w-[360px]">
        {/* Folder Back Plate + Top Tab */}
        <div
          className={`absolute inset-x-0 bottom-0 h-[226px] rounded-2xl border transition-colors duration-300 ${
            isLight
              ? 'border-black/15 bg-[#DFDFDF]'
              : 'border-white/15 bg-[#121212]'
          }`}
        >
          <div
            className={`absolute -top-7 left-0 flex h-8 min-w-[132px] items-center gap-2 rounded-t-xl border border-b-0 px-3.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
              isLight
                ? 'border-black/15 bg-[#DFDFDF] text-black/80'
                : 'border-white/15 bg-[#121212] text-white/80'
            }`}
          >
            <span>{project.index}</span>
            <span className="opacity-45">/</span>
            <span>{CATEGORY_LABELS[project.category]}</span>
          </div>
        </div>

        {/* Project Cards Nestled Inside Folder at Rest, Fanning Out on Hover / Mobile Scroll */}
        <div className="pointer-events-none absolute inset-x-4 top-[34px] bottom-4 flex items-start justify-center">
          {previewItems.map((item, idx) => {
            const transforms = getFanTransform(idx, count);
            const posterSrc = item.type === 'video' ? VIDEO_POSTERS[item.src] : undefined;
            return (
              <motion.div
                key={item.id}
                animate={isExpanded ? transforms.open : transforms.rest}
                transition={{
                  ...SPRING_FOLDER,
                  delay: isExpanded ? idx * 0.035 : (count - idx) * 0.02,
                }}
                style={{ zIndex: 10 + idx }}
                className="absolute h-[170px] w-[138px] overflow-hidden rounded-xl border border-white/25 bg-[#0D0D0D] shadow-[0_14px_34px_rgba(0,0,0,0.6)] sm:h-[176px] sm:w-[146px]"
              >
                {item.type === 'image' && (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}

                {item.type === 'video' && (
                  <div className="relative flex h-full w-full items-center justify-center bg-[#0A0A0A]">
                    {posterSrc ? (
                      <img
                        src={posterSrc}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="none"
                        className="h-full w-full object-cover opacity-85"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/50 bg-black/75 text-white backdrop-blur-sm">
                        <Film className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Folder Front Flap */}
        <motion.div
          animate={{
            rotateX: isExpanded ? -26 : 0,
            y: isExpanded ? 8 : 0,
          }}
          transition={SPRING_FOLDER}
          style={{ transformOrigin: 'bottom center', zIndex: 30 }}
          className={`absolute inset-x-0 bottom-0 flex h-[142px] flex-col justify-between rounded-2xl border p-4.5 backdrop-blur-md transition-shadow duration-300 ${
            isLight
              ? 'border-black/15 bg-gradient-to-b from-[#FFFFFF] to-[#EAEAEA] text-black shadow-[0_24px_50px_rgba(0,0,0,0.28)]'
              : 'border-white/15 bg-gradient-to-b from-[#1A1A1A]/95 to-[#0D0D0D]/98 text-white shadow-[0_24px_50px_rgba(0,0,0,0.65)]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                    isLight
                      ? 'border border-black/15 bg-black/5 text-black'
                      : 'border border-white/20 bg-white/10 text-white'
                  }`}
                >
                  {tool}
                </span>
              ))}
            </div>

            <div
              className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                isLight
                  ? 'border-black/15 bg-black text-white group-hover:scale-110'
                  : 'border-white/20 bg-white text-black group-hover:scale-110'
              }`}
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] opacity-75">
              {project.category === 'motion' ? (
                <Film className="h-3 w-3" />
              ) : project.isCarousel ? (
                <Layers className="h-3 w-3" />
              ) : (
                <Images className="h-3 w-3" />
              )}
              <span>
                {project.items.length}{' '}
                {project.items.length > 1 ? 'visuels' : 'vidéo'} · {project.year}
              </span>
            </div>

            <h3 className="truncate font-display text-lg leading-tight font-bold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-0.5 line-clamp-1 text-xs opacity-75">{project.subtitle}</p>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}
