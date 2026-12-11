import { journey } from './journey';
import { certifications } from './certifications';

const places = [
  ...journey.filter((item) => item.type === 'internship').map((item) => item.place),
  ...certifications.map((item) => item.place),
];

export const learnedAtPlaces = Array.from(new Set(places));
