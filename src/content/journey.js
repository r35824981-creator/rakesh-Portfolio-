/**
 * @typedef {Object} JourneyEntry
 * @property {string} id
 * @property {string} when
 * @property {'education' | 'internship' | 'prize' | 'project' | 'milestone'} type
 * @property {string} role
 * @property {string} place
 * @property {string} commitTag
 * @property {boolean} showInTable
 */

/** @type {JourneyEntry[]} */
export const journey = [
  {
    id: 'edu-10th',
    when: 'Matriculation',
    type: 'education',
    role: '10th (Matriculation)',
    place: 'B.C.N. High School, Ranpur',
    commitTag: 'edu:10th',
    showInTable: true,
  },
  {
    id: 'edu-plus2',
    when: '+2',
    type: 'education',
    role: '+2 Higher Secondary',
    place: 'Divine Higher Secondary College, Nayagarh',
    commitTag: 'edu:+2',
    showInTable: true,
  },
  {
    id: 'edu-btech',
    when: 'Jul 2023',
    type: 'education',
    role: 'B.Tech CSE, started',
    place: 'GEC Autonomous College, Bhubaneswar',
    commitTag: 'edu:cse',
    showInTable: true,
  },
  {
    id: 'intern-skillotech',
    when: 'Internship',
    type: 'internship',
    role: 'Intern',
    place: 'Skillotech',
    commitTag: 'exp:01',
    showInTable: true,
  },
  {
    id: 'intern-internshala',
    when: 'Internship',
    type: 'internship',
    role: 'Intern',
    place: 'Internshala',
    commitTag: 'exp:02',
    showInTable: true,
  },
  {
    id: 'intern-reinex',
    when: 'Internship',
    type: 'internship',
    role: 'Intern',
    place: 'Reinex.ai',
    commitTag: 'exp:03',
    showInTable: true,
  },
  {
    id: 'prize-powerlifting',
    when: 'Prize',
    type: 'prize',
    role: '2nd prize, powerlifting',
    place: 'Bhubaneswar',
    commitTag: 'win:lift',
    showInTable: true,
  },
  {
    id: 'prize-badminton',
    when: 'Prize',
    type: 'prize',
    role: '3rd prize, badminton',
    place: 'GEC',
    commitTag: 'win:court',
    showInTable: true,
  },
  {
    id: 'milestone-graduation',
    when: 'May 2027',
    type: 'milestone',
    role: 'Expected graduation',
    place: 'GEC Autonomous College, Bhubaneswar',
    commitTag: 'goal:2027',
    showInTable: true,
  },
];
