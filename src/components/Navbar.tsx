import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface NavbarProps {
  showLogos?: boolean;
}

export function Navbar({ showLogos = false }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0, 0.9]);
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 0.14]);

  const links = [
    { label: 'Projets', href: '#projets' },
    { label: 'Motion', href: '#motion' },
    ...(showLogos ? [{ label: 'Logos', href: '#logos' }] : []),
    { label: 'Méthode', href: '#methode' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-40 px-5 py-4 md:px-10"
        style={{
          backgroundColor: useTransform(bgOpacity, (v) => `rgba(8, 8, 8, ${v})`),
          backdropFilter: 'blur(14px)',
          borderBottom: useTransform(borderOpacity, (v) => `1px solid rgba(255,255,255,${v})`),
        }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          {/* Official Nani Logo */}
          <a href="#top" className="group flex shrink-0 items-center">
            <img
              src="/brand/nani-logo-dark.png"
              alt="Nani."
              className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-8"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden items-center gap-7 lg:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative font-mono text-xs uppercase tracking-[0.16em] text-white/75 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Controls: WhatsApp CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://wa.me/2290190433792"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-black transition-all hover:bg-neutral-200 sm:px-5 sm:py-2.5"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-black lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Glass Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#080808]/95 px-6 pt-6 pb-10 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/12 pb-5">
              <a href="#top" onClick={() => setMenuOpen(false)}>
                <img src="/brand/nani-logo-dark.png" alt="Nani." className="h-7 w-auto" />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Fermer le menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="my-auto flex flex-col gap-5 py-8">
              {links.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  className="flex items-center justify-between border-b border-white/10 pb-3.5 font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#F20C0C]"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-5 w-5 opacity-60" />
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <a
                href="https://wa.me/2290190433792"
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black"
              >
                <span>Écrire sur WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center font-mono text-[11px] tracking-[0.14em] text-white/60">
                +229 01 90 43 37 92
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
