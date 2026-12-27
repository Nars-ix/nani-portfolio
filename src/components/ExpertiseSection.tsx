import { motion } from 'framer-motion';

const DISCIPLINES = [
  {
    num: '01',
    title: 'Direction Artistique',
    description:
      'Conception d’univers visuels singuliers, cohérents et mémorables — de la recherche créative à la déclinaison multi-supports.',
    tools: ['Ps', 'Ai'],
  },
  {
    num: '02',
    title: 'Affiches & Carrousels',
    description:
      'Affiches événementielles, campagnes publicitaires à déclinaisons multiples et carrousels continus conçus pour capter l’attention sur les réseaux.',
    tools: ['Ps', 'Ai'],
  },
  {
    num: '03',
    title: 'Motion Design & Montage',
    description:
      'Animations typographiques, publicités produits, habillages dynamiques et vidéos sociales au rythme chirurgical.',
    tools: ['Ae', 'Pr'],
  },
  {
    num: '04',
    title: 'Identité & Chartes Graphiques',
    description:
      'Logos, systèmes typographiques, grilles éditoriales et guides de marque livrés en chartes PDF complètes prêtes pour la production.',
    tools: ['Ai', 'Ps'],
  },
];

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
              Savoir-faire &amp; Suite Adobe
            </p>
            <h2
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 3.75rem)' }}
              className="font-display leading-[1.04] font-extrabold tracking-[-0.03em] break-words"
            >
              EXPERTISE STUDIO
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75">
            Une approche hybride mêlant rigueur typographique, esthétique noir &amp; blanc à fort
            contraste et narration animée.
          </p>
        </div>

        <div className="divide-y divide-white/12 border-y border-white/12">
          {DISCIPLINES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group grid grid-cols-1 items-start gap-4 py-8 transition-colors hover:bg-white/[0.025] md:grid-cols-12 md:items-center md:px-4"
            >
              <span className="font-mono text-xs text-white/65 md:col-span-1">
                {item.num}
              </span>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white transition-transform duration-300 group-hover:translate-x-2 md:col-span-4 md:text-3xl">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/75 md:col-span-5">
                {item.description}
              </p>
              <div className="flex items-center gap-2 md:col-span-2 md:justify-end">
                {item.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-white/20 bg-white/[0.06] px-2.5 py-1 font-mono text-xs font-semibold text-white transition-colors group-hover:bg-white group-hover:text-black"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
