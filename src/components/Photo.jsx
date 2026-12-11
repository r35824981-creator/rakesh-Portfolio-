import { getPhoto } from '../lib/photos';

export function Photo({
  photoId,
  asset,
  priority = false,
  className = '',
  imgClassName = '',
  showCaption = false,
}) {
  const photo = asset ?? getPhoto(photoId);

  if (!photo) {
    return null;
  }

  return (
    <figure className={className}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding={priority ? 'sync' : 'async'}
        style={{ objectPosition: photo.objectPosition }}
        className={`block h-full w-full object-cover ${imgClassName}`.trim()}
      />
      {showCaption && photo.caption ? (
        <figcaption className="mt-2.5 text-sm text-muted">
          {photo.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
