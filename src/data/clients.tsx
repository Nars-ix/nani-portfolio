import type { ReactNode } from 'react';

export interface ClientBrand {
  id: string;
  name: string;
  sector: string;
  /**
   * Optional path to the real client logo image (e.g. '/clients/abibeko.png').
   * When provided, it automatically replaces the default SVG emblem everywhere
   * (Logo Cloud + Testimonials).
   */
  imageSrc?: string;
  renderIcon: (className?: string) => ReactNode;
}

export const CLIENT_BRANDS: ClientBrand[] = [
  {
    id: 'abibeko',
    name: 'Abibèko Studios',
    sector: 'Production & Événementiel',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M12 27L20 11L28 27M15 22.5H25"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="11" r="2.2" fill="#F20C0C" />
      </svg>
    ),
  },
  {
    id: 'novas',
    name: 'Novas Multiservices',
    sector: 'Services aux entreprises',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M13 27V13L27 27V13"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'sadikou',
    name: 'Sadikou Academy',
    sector: 'Formation Cybersécurité',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <path
          d="M20 4L33 10V19.5C33 27.5 27.4 33.4 20 36C12.6 33.4 7 27.5 7 19.5V10L20 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M15 20.5L18.5 24L26 16"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'weact',
    name: 'WeAct',
    sector: 'Plateforme Talents',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M10 14L14.5 26L20 16.5L25.5 26L30 14"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'allo-labo',
    name: 'Allo Labo',
    sector: 'Santé & Produits',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="2" />
        <path
          d="M20 12V28M12 20H28"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'bankono',
    name: 'Bankono',
    sector: 'Tech & Mobile',
    renderIcon: (className = 'h-9 w-9') => (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="2" y="2" width="36" height="36" rx="10" stroke="currentColor" strokeWidth="2" />
        <path
          d="M14 12H22C24.8 12 26.5 13.5 26.5 15.8C26.5 17.7 25.2 19 23.4 19.5C25.6 20 27 21.5 27 23.8C27 26.3 25 28 22 28H14V12Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function ClientLogoMark({
  brand,
  className = 'h-9 w-9',
}: {
  brand: ClientBrand;
  className?: string;
}) {
  if (brand.imageSrc) {
    return (
      <img
        src={brand.imageSrc}
        alt={brand.name}
        loading="lazy"
        className={`${className} object-contain`}
      />
    );
  }
  return <>{brand.renderIcon(className)}</>;
}
