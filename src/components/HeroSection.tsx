import { motion } from 'framer-motion';
import { ArrowDown, FolderOpen, Play } from 'lucide-react';
import { FloatingSoftware3D } from './FloatingSoftware3D';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#080808] studio-grid px-5 pt-24 pb-8 md:px-10"
    >
      {/* Radial subtle studio vignette */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,255,255,0.05) 0%, rgba(8,8,8,0.45) 55%, rgba(8,8,8,0.97) 100%)',
        }}
      />

      {/* Real 3D Floating Adobe Suite Icons (Ps, Ai, Ae, Pr) on Desktop AND Mobile */}
      <FloatingSoftware3D />

      {/* Mobile Full-Background Frosted Liquid-Glass Veil over the moving 3D logos */}
      <div
        className="pointer-events-none absolute inset-0 z-[15] md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(8,8,8,0.18) 0%, rgba(16,16,18,0.34) 50%, rgba(8,8,8,0.22) 100%)',
          backdropFilter: 'blur(7px) saturate(145%)',
          WebkitBackdropFilter: 'blur(7px) saturate(145%)',
        }}
        aria-hidden="true"
      />

      {/* Center Kinetic Brand Logo & Typography */}
      <div className="relative z-20 mx-auto my-auto flex w-full max-w-5xl flex-col items-center py-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
          className="mb-6 inline-flex max-w-full items-center rounded-full border border-white/20 bg-black/55 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/90 sm:text-[11px] sm:tracking-[0.2em]">
            Graphiste Designer · Motion Designer · Directeur Artistique
          </span>
        </motion.div>

        {/* Official Sculptural Nani Logo */}
        <div className="overflow-hidden px-4 py-2">
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: EASE_EDITORIAL }}
            className="flex items-center justify-center"
          >
            <img
              src="/brand/nani-logo-dark.png"
              alt="Nani."
              className="h-20 w-auto max-w-[82vw] object-contain drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)] sm:h-28 md:h-32"
            />
          </motion.div>
        </div>

        <div className="mt-5 overflow-hidden px-1">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.28, ease: EASE_EDITORIAL }}
            className="max-w-2xl text-base leading-relaxed font-light text-white/85 sm:text-lg md:text-xl"
          >
            <span className="font-medium text-white">Je transforme vos idées en design.</span>{' '}
            Affiches percutantes, carrousels narratifs, logos et motion design pensés pour marquer
            les esprits.
          </motion.p>
        </div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: EASE_EDITORIAL }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projets"
            className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-white px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-all hover:scale-[1.03] hover:bg-neutral-200"
          >
            <FolderOpen className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6" />
            <span>Ouvrir les dossiers</span>
          </a>

          <a
            href="#motion"
            className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full border border-white/30 bg-black/55 px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md transition-all hover:border-white hover:bg-white/10"
          >
            <Play className="h-3.5 w-3.5 fill-white transition-transform duration-300 group-hover:scale-110" />
            <span>Voir les vidéos</span>
          </a>
        </motion.div>
      </div>

      {/* Minimal Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="relative z-20 mx-auto flex justify-center pt-2"
      >
        <a
          href="#projets"
          aria-label="Voir les projets"
          className="group flex flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white"
        >
          <span>Projets</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-transform duration-300 group-hover:translate-y-1">
            <ArrowDown className="h-3.5 w-3.5" />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
