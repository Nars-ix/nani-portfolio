import type { ClientBrand } from '../data/clients';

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
