import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sparkles, Sun, X } from 'lucide-react';
import type { LogoShowcaseItem } from '../types/portfolio';

interface LogosShowcaseSectionProps {
  logos: LogoShowcaseItem[];
}

export function LogosShowcaseSection({ logos }: LogosShowcaseSectionProps) {
  const [surfaceMode, setSurfaceMode] = useState<'dark' | 'light'>('dark');
  const [selectedLogo, setSelectedLogo] = useState<LogoShowcaseItem | null>(null);

  // Hide the Logos section until at least 2 client logos are published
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
            <p className="max-w-md text-sm leading-relaxed text-white/60 lg:text-right">
              Testez le contraste de chaque identité sur fond noir ou blanc comme dans un studio de
              direction artistique.
            </p>

            {/* Interactive Surface Switcher */}
            <div className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] p-1">
              <button
                type="button"
                onClick={() => setSurfaceMode('dark')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  surfaceMode === 'dark'
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Moon className="h-3.5 w-3.5" />
                <span>Fond Noir</span>
              </button>
              <button
                type="button"
                onClick={() => setSurfaceMode('light')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  surfaceMode === 'light'
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/65 hover:text-white'
                }`}
              >
                <Sun className="h-3.5 w-3.5" />
                <span>Fond Blanc</span>
              </button>
            </div>
          </div>
        </div>

        {/* Architectural Specimen Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {logos.map((logo, idx) => {
            const displaySrc =
              isLightSurface && logo.imageUrlLight ? logo.imageUrlLight : logo.imageUrl;

            return (
              <motion.article
                key={logo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => setSelectedLogo(logo)}
                className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#111111] transition-all duration-500 hover:-translate-y-1.5 hover:border-white/30"
              >
                {/* Logo Specimen Stage */}
                <div
                  className={`relative flex aspect-[16/11] w-full items-center justify-center p-10 transition-colors duration-500 ${
                    isLightSurface ? 'bg-[#F8F8F8] studio-grid-light' : 'bg-[#080808] studio-grid'
                  }`}
                >
                  {/* Subtle Corner Registration Marks */}
                  <span
                    className={`pointer-events-none absolute top-4 left-4 h-3 w-3 border-t border-l ${
                      isLightSurface ? 'border-black/25' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute top-4 right-4 h-3 w-3 border-t border-r ${
                      isLightSurface ? 'border-black/25' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l ${
                      isLightSurface ? 'border-black/25' : 'border-white/25'
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r ${
                      isLightSurface ? 'border-black/25' : 'border-white/25'
                    }`}
                  />

                  <img
                    src={displaySrc}
                    alt={logo.name}
                    loading="lazy"
                    className="max-h-28 max-w-[78%] object-contain transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Metadata Footer */}
                <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-white">
                      {logo.name}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/45">
                      {logo.sector || logo.client}
                    </p>
                  </div>
                  <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-white/70">
                    {logo.year}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Logo Zoom Specimen Modal */}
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
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D0D] text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedLogo(null)}
                aria-label="Fermer"
                className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-white hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                className={`flex aspect-[16/9] w-full items-center justify-center p-12 ${
                  isLightSurface ? 'bg-[#F8F8F8]' : 'bg-[#070707]'
                }`}
              >
                <img
                  src={
                    isLightSurface && selectedLogo.imageUrlLight
                      ? selectedLogo.imageUrlLight
                      : selectedLogo.imageUrl
                  }
                  alt={selectedLogo.name}
                  className="max-h-48 max-w-[80%] object-contain"
                />
              </div>

              <div className="border-t border-white/10 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-2xl font-bold">{selectedLogo.name}</h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-white/50">
                    {selectedLogo.client} · {selectedLogo.year}
                  </span>
                </div>
                {selectedLogo.description && (
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    {selectedLogo.description}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
