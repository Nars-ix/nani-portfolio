import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sparkles, Sun, X } from 'lucide-react';
import type { LogoShowcaseItem } from '../types/portfolio';

interface LogosShowcaseSectionProps {
  logos: LogoShowcaseItem[];
}

export function LogosShowcaseSection({ logos }: LogosShowcaseSectionProps) {
  // Default to crisp white specimen canvas so every logo's authentic colors pop immediately
  const [surfaceMode, setSurfaceMode] = useState<'dark' | 'light'>('light');
  const [selectedLogo, setSelectedLogo] = useState<LogoShowcaseItem | null>(null);

  if (logos.length < 2) return null;

  const isLightSurface = surfaceMode === 'light';

  return (
    <section
      id="logos"
      className="relative overflow-x-clip border-t border-white/10 bg-[#0A0A0A] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Interactive Dark/Light Background Inspector */}
        <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/12 pb-8 lg:flex-row lg:items-end">
          <div className="min-w-0">
            <div className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Identités de Marque</span>
            </div>
            <h2
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 3.75rem)' }}
              className="font-display leading-[1.04] font-extrabold tracking-[-0.03em] break-words"
            >
              LOGOS &amp; SIGNATURES
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-white/75 lg:text-right">
              Sélection de logotypes créés sur mesure. Basculez entre fond blanc et fond noir pour
              apprécier l&apos;équilibre et le contraste de chaque marque.
            </p>

            {/* Interactive Surface Switcher */}
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setSurfaceMode('light')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  surfaceMode === 'light'
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                <span>Fond Blanc</span>
              </button>
              <button
                type="button"
                onClick={() => setSurfaceMode('dark')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  surfaceMode === 'dark'
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span>Fond Noir</span>
              </button>
            </div>
          </div>
        </div>

        {/* Pure Visual Specimen Grid (No brand names shown, per client request) */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {logos.map((logo, idx) => {
            const displaySrc =
              isLightSurface && logo.imageUrlLight ? logo.imageUrlLight : logo.imageUrl;
            const indexLabel = String(idx + 1).padStart(2, '0');

            return (
              <motion.article
                key={logo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (idx % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedLogo(logo)}
                className={`group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-1.5 ${
                  isLightSurface
                    ? 'border-black/10 bg-[#FAFAFA] studio-grid-light hover:border-black/30 hover:shadow-[0_20px_50px_rgba(255,255,255,0.1)]'
                    : 'border-white/12 bg-[#0C0C0C] studio-grid hover:border-white/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]'
                }`}
              >
                <div className="relative flex aspect-[4/3] w-full items-center justify-center p-7 sm:p-9">
                  {/* Subtle Corner Registration Marks */}
                  <span
                    className={`pointer-events-none absolute top-3.5 left-3.5 h-2.5 w-2.5 border-t border-l ${
                      isLightSurface ? 'border-black/20' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute top-3.5 right-3.5 h-2.5 w-2.5 border-t border-r ${
                      isLightSurface ? 'border-black/20' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-3.5 left-3.5 h-2.5 w-2.5 border-b border-l ${
                      isLightSurface ? 'border-black/20' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-3.5 right-3.5 h-2.5 w-2.5 border-b border-r ${
                      isLightSurface ? 'border-black/20' : 'border-white/25'
                    }`}
                  />

                  {/* Minimalist Index Badge Only */}
                  <span
                    className={`pointer-events-none absolute top-3.5 right-5 font-mono text-[10px] tracking-[0.16em] ${
                      isLightSurface ? 'text-black/35' : 'text-white/40'
                    }`}
                  >
                    {indexLabel}
                  </span>

                  <img
                    src={displaySrc}
                    alt={`Création logo ${indexLabel}`}
                    loading="lazy"
                    className="max-h-24 max-w-[82%] object-contain transition-transform duration-500 group-hover:scale-108 sm:max-h-28"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Logo Zoom Specimen Modal (No names, with surface toggle) */}
      <AnimatePresence>
        {selectedLogo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedLogo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D0D] text-white shadow-2xl"
            >
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSurfaceMode((m) => (m === 'light' ? 'dark' : 'light'))}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/75 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur-md hover:bg-white hover:text-black"
                >
                  {isLightSurface ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
                  <span>{isLightSurface ? 'Fond Noir' : 'Fond Blanc'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedLogo(null)}
                  aria-label="Fermer"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-white hover:text-black"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div
                className={`flex aspect-[16/10] w-full items-center justify-center p-12 transition-colors duration-300 ${
                  isLightSurface ? 'bg-[#FAFAFA] studio-grid-light' : 'bg-[#080808] studio-grid'
                }`}
              >
                <img
                  src={
                    isLightSurface && selectedLogo.imageUrlLight
                      ? selectedLogo.imageUrlLight
                      : selectedLogo.imageUrl
                  }
                  alt="Aperçu logotype"
                  className="max-h-56 max-w-[82%] object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
