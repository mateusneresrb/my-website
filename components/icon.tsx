type IconProps = { name: string; size: number; className?: string };

export const Icon = ({ name, size, className }: IconProps) => (
  <svg width={size} height={size} className={className} aria-hidden="true">
    <use href={`/icons/sprite.svg#${name}`} />
  </svg>
);
