import { ArrowUpRight, MessageCircle } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

export function ContactFooter() {
  const phoneDisplay = '+229 01 90 43 37 92';
  const whatsappUrl = 'https://wa.me/2290190433792';
  const facebookUrl = 'https://www.facebook.com/share/1KjSvqxzv3/?mibextid=wwXIfr';
  const tiktokUrl = 'https://www.tiktok.com/@elvis_nani6?_r=1&_t=ZG-9CaCzEBluEh';

  return (
    <footer
      id="contact"
      className="relative overflow-x-clip border-t border-white/10 bg-[#050505] px-5 pt-24 pb-12 text-white md:px-10 md:pt-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-10 border-b border-white/12 pb-16 lg:flex-row lg:items-end">
          <div className="min-w-0 max-w-full">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.22em] text-white/70">
              Vous cherchez un Graphiste Designer ?
            </p>
            <h2
              style={{ fontSize: 'clamp(2.15rem, 8.2vw, 5.75rem)' }}
              className="max-w-full font-display leading-[0.96] font-extrabold tracking-[-0.04em] break-words"
            >
              CRÉONS
              <br />
              ENSEMBLE.
            </h2>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <img
              src="/brand/nani-logo-dark.png"
              alt="Nani."
              className="h-9 w-auto object-contain"
            />
            <p className="max-w-sm text-sm leading-relaxed text-white/75 lg:text-right">
              Parlons de votre prochaine affiche, campagne carrousel, identité de marque ou vidéo
              motion design. Disponible au Bénin et à l&apos;international.
            </p>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-white px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-transform hover:scale-[1.03] hover:bg-neutral-200"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Écrire sur WhatsApp</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright + Phone + Real Social Links */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.15em] text-white/70 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {CURRENT_YEAR} NANI. — IDENTITÉ VISUELLE, PRINT, DIGITAL &amp; MOTION</span>
            <span className="hidden text-white/35 sm:inline">·</span>
            <a
              href="tel:+2290190433792"
              className="whitespace-nowrap font-semibold text-white transition-colors hover:text-[#F20C0C]"
            >
              {phoneDisplay}
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              WhatsApp
            </a>
            <a
              href={facebookUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-white"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
