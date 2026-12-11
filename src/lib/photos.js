/**
 * @typedef {Object} PhotoAsset
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string | null} caption
 * @property {string} section
 * @property {number} width
 * @property {number} height
 * @property {string} objectPosition
 */

const photoModules = import.meta.glob('../../photos/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
});

/**
 * Resolve an asset URL by trying candidate filenames in photos/.
 * @param {string[]} candidates
 * @returns {string | null}
 */
function findPhotoUrl(candidates) {
  for (const candidate of candidates) {
    const matchKey = Object.keys(photoModules).find((path) =>
      path.endsWith(`/${candidate}`)
    );
    if (matchKey) {
      return photoModules[matchKey];
    }
  }
  return null;
}

/**
 * Photo registry mapping section slots to photos placed in `photos/`.
 * Prefers WebP filenames from `photos/manifest.md` when present and uses
 * the PNG portraits provided in `photos/` directly.
 */
const PHOTO_SLOTS = [
  {
    id: 'hero',
    section: 'hero',
    files: [
      '01-hero-portrait.webp',
      '1.jpg',
      'Gemini_Generated_Image_rgaz47rgaz47rgaz (1).png',
    ],
    alt: 'Portrait of Rakesh Rout in a dark collared shirt against a dark studio backdrop with a subtle blue glow.',
    caption: null,
    width: 1024,
    height: 1280,
    objectPosition: '50% 18%',
  },
  {
    id: 'about',
    section: 'about',
    files: [
      '02-about-portrait.webp',
      '2.jpg',
      'Gemini_Generated_Image_vwiuy4vwiuy4vwiu.png',
    ],
    alt: 'Portrait of Rakesh Rout wearing a dark blazer and shirt in a softly lit workspace.',
    caption: null,
    width: 1024,
    height: 1280,
    objectPosition: '50% 18%',
  },
  {
    id: 'story-desk',
    section: 'story-4',
    files: [
      '03-desk.webp',
      '4.jpg',
      'Gemini_Generated_Image_rgaz47rgaz47rgaz (2).png',
    ],
    alt: 'Rakesh Rout seated at his desk with two monitors showing code editors behind him.',
    caption: 'At the desk with code on both monitors.',
    width: 1024,
    height: 1280,
    objectPosition: '50% 22%',
  },
  {
    id: 'beyond-stage',
    section: 'beyond',
    files: [
      '04-powerlifting.webp',
      '3.jpg',
      'Gemini_Generated_Image_rgaz47rgaz47rgaz.png',
    ],
    alt: 'Rakesh Rout speaking at a podium under blue stage lighting.',
    caption: 'Speaking at a college event under blue stage lights.',
    width: 1024,
    height: 1280,
    objectPosition: '50% 18%',
  },
];

/**
 * Return resolved photo metadata for a given section or slot id.
 * @param {string} slotId
 * @returns {PhotoAsset | null}
 */
export function getPhoto(slotId) {
  const entry = PHOTO_SLOTS.find(
    (item) => item.id === slotId || item.section === slotId
  );
  if (!entry) return null;

  const src = findPhotoUrl(entry.files);
  if (!src) return null;

  return {
    id: entry.id,
    src,
    alt: entry.alt,
    caption: entry.caption,
    section: entry.section,
    width: entry.width,
    height: entry.height,
    objectPosition: entry.objectPosition,
  };
}

/**
 * Look up an optional project screenshot (`p-NN-slug.webp`).
 * @param {string} projectId
 * @returns {PhotoAsset | null}
 */
export function getProjectPhoto(projectId) {
  const matchKey = Object.keys(photoModules).find((path) =>
    path.includes(`-${projectId}.webp`)
  );
  if (!matchKey) return null;

  return {
    id: `project-${projectId}`,
    src: photoModules[matchKey],
    alt: `Screenshot of ${projectId}`,
    caption: null,
    section: `project:${projectId}`,
    width: 1600,
    height: 1000,
    objectPosition: '50% 0%',
  };
}

export function getAllGalleryPhotos() {
  return PHOTO_SLOTS.map((slot) => getPhoto(slot.id)).filter(Boolean);
}
