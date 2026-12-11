/**
 * @typedef {Object} SocialChannel
 * @property {'github' | 'linkedin' | 'x' | 'instagram'} id
 * @property {string} label
 * @property {string | null} href
 * @property {boolean} confirmed
 */

export const links = {
  github: 'https://github.com/r35824981-creator',
  marginaliaRepo: 'https://github.com/r35824981-creator/marginalia',
  email: 'r35824981@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rakesh-rout-9558893b6',
  instagram: 'https://www.instagram.com/editor_rak08/',
  x: null, // TODO(Rakesh) in connect.md
  resumePdf: null, // TODO(Rakesh) add public/resume.pdf
};

/** @type {SocialChannel[]} */
export const socialChannels = [
  {
    id: 'github',
    label: 'GitHub',
    href: links.github,
    confirmed: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: links.linkedin,
    confirmed: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: links.instagram,
    confirmed: true,
  },
];
