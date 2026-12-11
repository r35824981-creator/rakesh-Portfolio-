import { getPhoto } from '../lib/photos';
import { FloatingStat } from './FloatingStat';

const POSITION_CLASSES = {
  'top-left': 'left-0 top-4 sm:-left-6 sm:top-8',
  'top-right': 'right-0 top-0 sm:-right-4 sm:top-2',
  'bottom-left': 'left-0 bottom-4 sm:-left-8 sm:bottom-10',
  'bottom-right': 'right-0 bottom-0 sm:-right-2 sm:bottom-3',
};

export function PortraitGlow({ photoId, stats }) {
  const photo = getPhoto(photoId);

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] items-center justify-center py-6 sm:max-w-[440px] sm:py-8">
      <div
        className="glow-hero pointer-events-none absolute inset-0 rounded-full"
        aria-hidden="true"
      />
      <div
        className="relative h-[260px] w-[260px] overflow-hidden rounded-full border border-border-strong/70 bg-surface sm:h-[340px] sm:w-[340px]"
      >
        {photo ? (
          <img
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            style={{ objectPosition: photo.objectPosition }}
            className="h-full w-full object-cover"
          />
        ) : null}
        <div
          className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10"
          aria-hidden="true"
        />
      </div>

      {stats.map((stat) => (
        <FloatingStat
          key={stat.id}
          value={stat.value}
          label={stat.label}
          className={`absolute z-10 ${POSITION_CLASSES[stat.heroPosition] ?? ''}`}
        />
      ))}
    </div>
  );
}
