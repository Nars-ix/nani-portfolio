import * as React from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '../../lib/utils';

export type LogoEntry = {
  icon: React.ReactNode;
  name?: string;
  id?: string;
};

export type LogoCloudSwapProps = {
  logos: LogoEntry[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  interval?: number;
  stagger?: number;
  className?: string;
};

const WIPE_DURATION = 0.92;
const WIPE_TIMES = [0, 0.4, 1];

function LogoItem({
  logo,
  index,
  isWaving,
  stagger,
  totalCount,
  onDone,
}: {
  logo: LogoEntry;
  index: number;
  isWaving: boolean;
  stagger: number;
  totalCount: number;
  onDone: () => void;
}) {
  return (
    <motion.div
      aria-label={logo.name ?? 'Logo'}
      animate={
        isWaving
          ? {
              clipPath: [
                'inset(0 0% 0 0)',
                'inset(0 100% 0 0)',
                'inset(0 0% 0 0)',
              ],
              filter: ['blur(0px)', 'blur(8px)', 'blur(0px)'],
              opacity: [1, 0.2, 1],
            }
          : {
              clipPath: 'inset(0 0% 0 0)',
              filter: 'blur(0px)',
              opacity: 1,
            }
      }
      transition={
        isWaving
          ? {
              clipPath: {
                duration: WIPE_DURATION,
                times: WIPE_TIMES,
                ease: 'easeInOut',
                delay: index * stagger,
              },
              filter: {
                duration: WIPE_DURATION * 0.9,
                times: WIPE_TIMES,
                ease: 'easeInOut',
                delay: index * stagger,
              },
              opacity: {
                duration: WIPE_DURATION * 0.85,
                times: WIPE_TIMES,
                ease: 'easeInOut',
                delay: index * stagger,
              },
            }
          : {
              duration: 0.3,
              ease: 'easeOut',
            }
      }
      onAnimationComplete={() => {
        if (isWaving && index === totalCount - 1) onDone();
      }}
      whileHover={{
        scale: 1.07,
        opacity: 1,
        filter: 'blur(0px)',
        transition: { type: 'spring', stiffness: 340, damping: 24 },
      }}
      className="group flex w-28 shrink-0 cursor-default flex-col items-center gap-2.5 sm:w-36"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white/90 transition-colors duration-300 group-hover:border-white/35 group-hover:bg-white/[0.08] group-hover:text-white sm:h-14 sm:w-14">
        {logo.icon}
      </span>
      {logo.name && (
        <span className="select-none text-center font-mono text-[11px] font-medium tracking-wide text-white/75 transition-colors group-hover:text-white">
          {logo.name}
        </span>
      )}
    </motion.div>
  );
}

export default function LogoCloudSwap({
  logos,
  eyebrow,
  title = 'Ils m’ont fait confiance',
  subtitle,
  interval = 4200,
  stagger = 0.11,
  className,
}: LogoCloudSwapProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.2 });
  const [waving, setWaving] = React.useState(false);

  React.useEffect(() => {
    if (logos.length === 0 || !inView) return;
    const id = window.setInterval(() => setWaving(true), interval);
    return () => window.clearInterval(id);
  }, [interval, logos.length, inView]);

  const handleDone = React.useCallback(() => {
    setWaving(false);
  }, []);

  if (logos.length === 0) return null;

  return (
    <div ref={containerRef} className={cn('w-full', className)}>
      <div className="mx-auto max-w-2xl text-center">
        {eyebrow && (
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-white/70">
            {eyebrow}
          </p>
        )}
        <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-white/70">{subtitle}</p>
        )}
      </div>

      {/* Single responsive container (prevents duplicate animation callbacks) */}
      <div className="mx-auto mt-10 max-w-5xl sm:mt-12">
        <div className="grid grid-cols-2 place-items-center gap-x-4 gap-y-7 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-8 md:gap-10">
          {logos.map((logo, i) => (
            <LogoItem
              key={logo.id ?? i}
              logo={logo}
              index={i}
              isWaving={waving}
              stagger={stagger}
              totalCount={logos.length}
              onDone={handleDone}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
