import { motion } from 'framer-motion';
import { CheckCircle2, Quote } from 'lucide-react';
import { CLIENT_BRANDS } from '../data/clients';
import type { LogoShowcaseItem } from '../types/portfolio';
import { ClientLogoMark } from './ClientLogoMark';
import LogoCloudSwap, { type LogoEntry } from './ui/logo-clouds';

interface CaseStudiesProofSectionProps {
  logos: LogoShowcaseItem[];
}

const METHOD_STEPS = [
  {
    step: '01',
    title: 'Immersion & Brief',
    text: 'Analyse de votre cible, de vos objectifs commerciaux et de vos codes de marque avant le premier pixel.',
  },
  {
    step: '02',
    title: 'Direction Artistique',
    text: 'Définition de la hiérarchie visuelle, des typographies, des contrastes et de plusieurs pistes créatives.',
  },
  {
    step: '03',
    title: 'Création & Motion',
    text: 'Exécution chirurgicale sous Photoshop, Illustrator, After Effects et Premiere Pro pour un rendu studio.',
  },
  {
    step: '04',
    title: 'Déclinaisons & Livraison',
    text: 'Formats optimisés print et réseaux sociaux (carrousels, stories, vidéos) prêts à publier immédiatement.',
  },
];

const GENERAL_RESULTS = [
  {
    metric: '3 sec',
    label: 'Pour capter l’attention',
    detail: 'Compositions pensées pour stopper le scroll et clarifier votre message instantanément.',
  },
  {
    metric: '100%',
    label: 'Cohérence multi-supports',
    detail: 'Une même exigence visuelle sur vos affiches, carrousels, logos et vidéos motion.',
  },
  {
    metric: '2 à 3',
    label: 'Pistes & déclinaisons',
    detail: 'Plusieurs angles visuels proposés sur les campagnes clés pour valider la meilleure option.',
  },
  {
    metric: 'Print & Web',
    label: 'Livrables prêts à l’emploi',
    detail: 'Fichiers haute définition calibrés pour l’impression, Instagram, TikTok, WhatsApp et YouTube.',
  },
];

const TESTIMONIALS = [
  {
    brandId: 'abibeko',
    quote:
      'Nani a su traduire l’énergie de notre tournée européenne en une série d’affiches cohérentes et percutantes. Livraison rapide et vrai sens du détail.',
    author: 'Direction — Abibèko Studios',
    context: 'Direction Artistique & Affiches',
  },
  {
    brandId: 'sadikou',
    quote:
      'Nos visuels de formation FortiOS ont tout de suite gagné en crédibilité. Les différentes propositions nous ont permis de choisir la meilleure déclinaison.',
    author: 'Équipe — Sadikou Academy',
    context: 'Campagne Masterclass',
  },
  {
    brandId: 'allo-labo',
    quote:
      'Un travail propre, moderne et fluide en motion design. Nos produits et notre application sont mis en valeur exactement comme nous l’imaginions.',
    author: 'Équipe — Allo Labo',
    context: 'Motion Design & Vidéo Produit',
  },
];

export function CaseStudiesProofSection({ logos }: CaseStudiesProofSectionProps) {
  // Use the real uploaded logos without names in LogoCloudSwap
  const cloudLogos: LogoEntry[] = logos.map((logo, idx) => ({
    id: logo.id,
    icon: (
      <img
        src={logo.imageUrl}
        alt={`Identité ${String(idx + 1).padStart(2, '0')}`}
        loading="lazy"
        className="max-h-10 max-w-full object-contain sm:max-h-12"
      />
    ),
  }));

  return (
    <section
      id="methode"
      className="relative overflow-x-clip border-t border-white/10 bg-[#080808] px-5 py-24 text-white md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* 21st.dev Animated Logo Cloud Swap (Real Logos, No Names) */}
        <div className="mb-20 border-b border-white/12 pb-16">
          <LogoCloudSwap
            logos={cloudLogos}
            eyebrow="Collaborations"
            title="Ils m’ont fait confiance"
            subtitle="Marques, structures, événements et entreprises accompagnés sur leurs identités, campagnes et vidéos."
          />
        </div>

        {/* Unified Method & General Results Panel */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="min-w-0">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-white/70">
              Approche Studio
            </p>
            <h2
              style={{ fontSize: 'clamp(1.85rem, 6.2vw, 3.75rem)' }}
              className="font-display leading-[1.04] font-extrabold tracking-[-0.03em] break-words"
            >
              MÉTHODE &amp; RÉSULTATS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75">
            Un processus éprouvé sur l&apos;ensemble de mes projets pour transformer chaque brief en
            supports visuels qui convertissent.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-white/15 bg-[#0F0F0F]"
        >
          <div className="grid grid-cols-1 divide-y divide-white/12 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Half: General Method in 4 Steps */}
            <div className="p-7 sm:p-10 lg:col-span-7">
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Méthode de travail
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">
                  4 étapes clés
                </span>
              </div>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                {METHOD_STEPS.map((item) => (
                  <div key={item.step} className="flex flex-col">
                    <span className="font-mono text-xs font-semibold text-[#F20C0C]">
                      {item.step}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/75">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Half: General Results & Guarantees */}
            <div className="bg-[#141414] p-7 sm:p-10 lg:col-span-5">
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Résultats concrets
                </span>
                <CheckCircle2 className="h-4 w-4 text-[#F20C0C]" />
              </div>

              <div className="space-y-6">
                {GENERAL_RESULTS.map((res) => (
                  <div
                    key={res.label}
                    className="flex items-start gap-4 border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                  >
                    <span className="min-w-[82px] rounded-xl border border-white/15 bg-black px-3 py-2 text-center font-display text-sm font-extrabold text-white">
                      {res.metric}
                    </span>
                    <div>
                      <h4 className="font-display text-base font-bold text-white">{res.label}</h4>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">{res.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Client Testimonials with Brand Logos */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, idx) => {
            const brand = CLIENT_BRANDS.find((b) => b.id === t.brandId);
            return (
              <motion.blockquote
                key={t.author}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-3xl border border-white/12 bg-[#0D0D0D] p-6"
              >
                <div>
                  <Quote className="mb-4 h-5 w-5 text-white/45" />
                  <p className="text-sm leading-relaxed text-white/85">« {t.quote} »</p>
                </div>

                <footer className="mt-6 flex items-center gap-3.5 border-t border-white/10 pt-4">
                  {brand && (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-white">
                      <ClientLogoMark brand={brand} className="h-6 w-6" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {t.author}
                    </p>
                    <p className="truncate font-mono text-[11px] text-white/65">{t.context}</p>
                  </div>
                </footer>
              </motion.blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}
