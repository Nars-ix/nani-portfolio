import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function AboutSection() {
  return (
    <section
      id="apropos"
      className="relative overflow-x-clip border-t border-black/10 bg-[#F5F5F5] studio-grid-light px-5 py-24 text-[#080808] md:px-10 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Div: Clean Cropped Portrait */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-black/15 bg-white shadow-[0_28px_70px_rgba(0,0,0,0.14)]">
            <div className="aspect-square w-full overflow-hidden">
              <img
                src="/brand/nani-portrait.jpg"
                alt="Nani Elvis — Graphiste Designer & Directeur Artistique"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-black/10 bg-white px-6 py-4">
              <div>
                <p className="font-display text-base font-bold tracking-tight text-black">
                  NANI Elvis
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-black/70">
                  Graphiste Designer &amp; DA
                </p>
              </div>
              <img
                src="/brand/nani-logo-light.png"
                alt="Nani."
                className="h-5 w-auto object-contain"
              />
            </div>
          </div>
        </motion.div>

        {/* Right Div: Concise 2-line Headline & Description */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="flex min-w-0 flex-col items-start lg:col-span-7"
        >
          <span className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-black/65">
            À propos
          </span>

          <h2
            style={{ fontSize: 'clamp(2.2rem, 4vw, 4rem)' }}
            className="max-w-xl font-display leading-[1.05] font-extrabold tracking-[-0.03em] text-black"
          >
            CRÉER POUR{' '}
            <span className="underline decoration-[#F20C0C] decoration-4 underline-offset-8">
              MARQUER
            </span>
            .
          </h2>

          <p className="mt-7 text-base leading-relaxed text-black/85 sm:text-lg">
            Je suis <strong className="font-semibold text-black">Nani (Elvis)</strong>, Graphiste
            Designer, Motion Designer et Directeur Artistique basé au Bénin et disponible à
            l&apos;international. J&apos;accompagne les marques, entrepreneurs et organisateurs
            d&apos;événements dans la création d&apos;univers visuels qui marquent durablement.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-black/75 sm:text-base">
            De l&apos;affiche événementielle au carrousel à forte conversion, jusqu&apos;à la vidéo
            motion design, chaque création repose sur une hiérarchie claire, une typographie
            maîtrisée et une exécution soignée sous{' '}
            <span className="font-medium text-black">Photoshop</span>,{' '}
            <span className="font-medium text-black">Illustrator</span>,{' '}
            <span className="font-medium text-black">After Effects</span> et{' '}
            <span className="font-medium text-black">Premiere Pro</span>.
          </p>

          {/* Disciplines Strip */}
          <div className="mt-8 grid w-full grid-cols-2 gap-4 border-y border-black/15 py-6 sm:grid-cols-4">
            {[
              { label: 'Identité & Logos', sub: 'Sur-mesure' },
              { label: 'Print & Affiches', sub: 'Campagnes' },
              { label: 'Carrousels', sub: 'Social Media' },
              { label: 'Motion Design', sub: 'Vidéo & Pub' },
            ].map((pillar) => (
              <div key={pillar.label}>
                <p className="font-display text-sm font-bold text-black">{pillar.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-black/70">{pillar.sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/2290190433792"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.03] hover:bg-neutral-800"
            >
              <span>Discuter de votre projet</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
