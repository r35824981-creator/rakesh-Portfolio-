import { site } from '../content/site';
import { beyondContent } from '../content/beyond';
import { getPhoto } from '../lib/photos';
import { SectionHeader } from '../components/SectionHeader';
import { Card } from '../components/Card';
import { Chip } from '../components/Chip';
import { Todo } from '../components/Todo';

export function Beyond() {
  const { id, heading, subtitle } = site.sections.beyond;
  const photos = beyondContent.photos.map((photoId) => getPhoto(photoId)).filter(Boolean);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="mx-auto max-w-6xl px-6 py-16 md:px-10 md:py-24"
    >
      <SectionHeader id={`${id}-heading`} title={heading} subtitle={subtitle} />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {beyondContent.achievements.map((item) => (
          <Card key={item.id} interactive className="flex flex-col justify-between p-6">
            <div>
              <Chip variant="accent">{item.tag}</Chip>
              <h3 className="mt-4 text-lg font-semibold text-ink">
                {item.title}
              </h3>
            </div>
            <p className="mt-3 font-mono text-xs text-muted">{item.place}</p>
          </Card>
        ))}
      </div>

      {photos.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {photos.map((photo) => (
            <figure
              key={photo.id}
              tabIndex={0}
              className="group relative overflow-hidden rounded-2xl border border-border-default bg-surface"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  style={{ objectPosition: photo.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              {photo.caption ? (
                <figcaption className="caption-glass px-4 py-3 text-sm text-ink">
                  {photo.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      ) : null}

      <Todo what="Add real powerlifting and badminton WebP photos in photos/manifest.md" />
    </section>
  );
}
