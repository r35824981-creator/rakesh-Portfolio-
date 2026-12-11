import { journey } from './journey';
import { certifications } from './certifications';
import { projects } from './projects';

const internshipCount = journey.filter((item) => item.type === 'internship').length;
const projectCount = projects.filter((item) => item.id !== 'portfolio').length;
const certificationCount = certifications.length;
const prizeCount = journey.filter((item) => item.type === 'prize').length;

/**
 * Computed counts derived directly from content modules.
 * No number on the site is hand-typed.
 */
export const computedStats = [
  {
    id: 'internships',
    value: internshipCount,
    label: 'Internships',
    heroPosition: 'top-left',
  },
  {
    id: 'projects',
    value: projectCount,
    label: 'Projects',
    heroPosition: 'bottom-left',
  },
  {
    id: 'certifications',
    value: certificationCount,
    label: 'Certifications',
    heroPosition: 'top-right',
  },
  {
    id: 'prizes',
    value: prizeCount,
    label: 'Prizes',
    heroPosition: 'bottom-right',
  },
];
