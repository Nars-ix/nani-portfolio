import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Play, Volume2, VolumeX } from 'lucide-react';
import type { ProjectFolder } from '../types/portfolio';

interface MotionShowcaseSectionProps {
  motionProjects: ProjectFolder[];
  onOpenProject: (project: ProjectFolder) => void;
}

const VIDEO_POSTERS: Record<string, string> = {
  '/projects/motion/allo-labo.mp4': '/projects/motion/allo-labo-poster.jpg',
  '/projects/motion/allo-labo-lotion.mp4': '/projects/motion/allo-labo-lotion-poster.jpg',
  '/projects/motion/bankono-motion.mp4': '/projects/motion/bankono-motion-poster.jpg',
};

function VideoCard({
  project,
  onOpen,
}: {
  project: ProjectFolder;
  onOpen: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const firstVideo = project.items.find((i) => i.type === 'video');

  if (!firstVideo) return null;

  const posterUrl = VIDEO_POSTERS[firstVideo.src];

  const handleMouseEnter = () => {
    setIsPlaying(true);
    videoRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-black/15 bg-black text-white shadow-[0_24px_60px_rgba(0,0,0,0.16)]"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#0A0A0A]">
        <video
          ref={videoRef}
          src={firstVideo.src}
          poster={posterUrl}
          muted={isMuted}
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />

        {/* Subtle Dark Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        {/* Center Play Badge */}
        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-black/55 backdrop-blur-md transition-transform duration-300 group-hover:scale-110">
            <Play className="ml-1 h-6 w-6 fill-white text-white" />
          </div>
        </div>

        {/* Top Bar inside Video */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F20C0C]" />
            {project.tools.join(' · ')}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsMuted((m) => !m);
            }}
            aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black"
          >
            {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Bottom Caption */}
        <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/80">
              {project.client} · {project.items.length}{' '}
              {project.items.length > 1 ? 'vidéos' : 'vidéo'}
            </p>
            <h3 className="mt-1 font-display text-xl font-bold tracking-tight sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <span className="rounded-full bg-white px-4 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-black">
            Lire
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function MotionShowcaseSection({
  motionProjects,
  onOpenProject,
}: MotionShowcaseSectionProps) {
  if (motionProjects.length === 0) return null;

  return (
    <section
      id="motion"
      className="relative overflow-x-clip bg-[#F5F5F5] studio-grid-light px-5 py-24 text-[#080808] md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-black/15 pb-8 md:flex-row md:items-end">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.2em] text-black/70">
              <Film className="h-3.5 w-3.5" />
              <span>Motion Design &amp; Montage</span>
            </div>
            <h2
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 3.75rem)' }}
              className="font-display leading-[1.04] font-extrabold tracking-[-0.03em] break-words"
            >
              VIDÉOS EN MOUVEMENT
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <img
              src="/brand/nani-logo-light.png"
              alt="Nani."
              className="h-7 w-auto object-contain"
            />
            <p className="max-w-md text-sm leading-relaxed text-black/75 md:text-right">
              Cliquez sur une production pour ouvrir le lecteur plein écran (aperçu automatique au
              survol sur ordinateur). Conçu sur After Effects &amp; Premiere Pro.
            </p>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {motionProjects.map((project) => (
            <VideoCard
              key={project.id}
              project={project}
              onOpen={() => onOpenProject(project)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
