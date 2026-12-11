import { links } from './links';

/**
 * @typedef {Object} ProjectItem
 * @property {string} id
 * @property {string} title
 * @property {string} cardTag
 * @property {'shipped' | 'in-progress' | 'archived' | 'case-study'} status
 * @property {string} statusLabel
 * @property {string} oneLiner
 * @property {string[]} stack
 * @property {string[]} knownFacts
 * @property {{ repo: string | null, demo: string | null }} links
 * @property {string} previewKind
 * @property {string | null} problem
 * @property {string | null} built
 * @property {string | null} broke
 * @property {string | null} learned
 * @property {string | null} differently
 * @property {string | null} runLocally
 * @property {string | null} devNote
 */

/** @type {ProjectItem[]} */
export const projects = [
  {
    id: 'marginalia',
    title: 'Marginalia',
    cardTag: 'Python · ML Dashboard',
    status: 'shipped',
    statusLabel: 'Public repo',
    oneLiner:
      'A dashboard that finds at-risk students from attendance and marks.',
    stack: ['Python', 'Streamlit', 'scikit-learn'],
    knownFacts: [
      'Streamlit dashboard for tracking student risk.',
      'A scikit-learn classifier, trained offline, predicts a risk probability and a risk level for each student.',
      'Input is attendance and marks.',
    ],
    links: {
      repo: links.marginaliaRepo,
      demo: null,
    },
    previewKind: 'dashboard',
    problem: null,
    built: null,
    broke: null,
    learned: null,
    differently: null,
    runLocally: null,
    devNote:
      'Shows range beyond PHP, with a model trained offline and a simple dashboard on top.',
  },
  {
    id: 'hospital-appointments',
    title: 'Hospital and Clinic Appointment System',
    cardTag: 'Supabase · Final-year',
    status: 'in-progress',
    statusLabel: 'In progress',
    oneLiner:
      'A system where patients book appointment slots, doctors manage their schedules, and admins see reports.',
    stack: ['Supabase', 'Web Stack'],
    knownFacts: [
      'Final-year B.Tech CSE project.',
      'Patients book slots, doctors manage schedules, and admins handle reports.',
      'Email and SMS reminders are the stand-out feature.',
      'Supabase is the backend.',
    ],
    links: {
      repo: null,
      demo: null,
    },
    previewKind: 'schedule',
    problem: null,
    built: null,
    broke: null,
    learned: null,
    differently: null,
    runLocally: null,
    devNote:
      'Active final-year project — open to collaboration and feedback from fellow developers.',
  },
  {
    id: 'shopping-cart',
    title: 'Online Shopping Cart',
    cardTag: 'PHP · MySQL',
    status: 'case-study',
    statusLabel: 'PHP & MySQL',
    oneLiner:
      'A shopping cart with filtering, search, and tax calculation.',
    stack: ['PHP', 'MySQL'],
    knownFacts: [
      'Built with PHP and MySQL.',
      'Add to cart, remove item, and update quantity.',
      'Category and price filtering, and search.',
      'Price calculation with tax.',
    ],
    links: {
      repo: null,
      demo: null,
    },
    previewKind: 'cart',
    problem: null,
    built: null,
    broke: null,
    learned: null,
    differently: null,
    runLocally: null,
    devNote: null,
  },
  {
    id: 'product-listing',
    title: 'Product Listing with Filters',
    cardTag: 'PHP · SQL Filters',
    status: 'case-study',
    statusLabel: 'PHP & MySQL',
    oneLiner:
      'A product listing page with category, price, and keyword filters.',
    stack: ['PHP', 'MySQL'],
    knownFacts: [
      'Built with PHP and MySQL.',
      'Category, price, and keyword filters through GET and POST and SQL queries.',
      'Responsive UI.',
    ],
    links: {
      repo: null,
      demo: null,
    },
    previewKind: 'filters',
    problem: null,
    built: null,
    broke: null,
    learned: null,
    differently: null,
    runLocally: null,
    devNote: null,
  },
  {
    id: 'portfolio',
    title: 'This Portfolio',
    cardTag: 'React · Context Kit',
    status: 'in-progress',
    statusLabel: 'In progress',
    oneLiner:
      'The site you are reading, built with a six-file context method so an AI coding agent stays on spec.',
    stack: ['React', 'Vite', 'Tailwind CSS'],
    knownFacts: [
      'Built with the Six-File Context Methodology plus a story file, a connect file, a project content file, and a photos folder.',
      'Built for fellow developers first.',
    ],
    links: {
      repo: null,
      demo: null,
    },
    previewKind: 'context',
    problem: null,
    built: null,
    broke: null,
    learned: null,
    differently: null,
    runLocally: null,
    devNote:
      'The context folder captures architecture, UI tokens, code standards, and honesty rules before components are built.',
  },
];
