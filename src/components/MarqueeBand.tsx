const ITEMS = [
  'DIRECTION ARTISTIQUE',
  'AFFICHES & CAMPAGNES',
  'CARROUSELS NARRATIFS',
  'MOTION DESIGN',
  'CHARTES GRAPHIQUES',
  'PHOTOSHOP · ILLUSTRATOR · AFTER EFFECTS · PREMIERE PRO',
];

export function MarqueeBand() {
  return (
    <div className="relative overflow-hidden border-y border-white/12 bg-white py-4 text-black">
      <div className="animate-marquee flex items-center gap-10">
        {[...ITEMS, ...ITEMS].map((item, index) => (
          <div key={index} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm font-extrabold tracking-[0.18em] uppercase sm:text-base">
              {item}
            </span>
            <span className="h-2 w-2 rounded-full bg-black" />
          </div>
        ))}
      </div>
    </div>
  );
}
