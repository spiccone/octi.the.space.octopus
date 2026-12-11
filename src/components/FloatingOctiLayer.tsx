import type { FloatingOctiItem } from '../data/octiContent';

interface FloatingOctiLayerProps {
  items: FloatingOctiItem[];
}

/**
 * Ambient dark-space layer for themed floating Octis around lower sections.
 * Renders nothing until themed cutouts are added to FLOATING_THEMED_OCTIS.
 */
export function FloatingOctiLayer({ items }: FloatingOctiLayerProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {items.map((item) => (
        <img
          key={item.id}
          src={item.src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`select-none object-contain ${item.positionClass} ${item.animationClass}`}
        />
      ))}
    </div>
  );
}
