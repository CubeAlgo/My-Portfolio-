export const portfolio = {
  firstName: 'Avneet',
  lastName: 'Prakash',
  descriptor: 'Selected work, experiences & interests.',
};

export const chapters = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    summary: 'Competitive mathematics, olympiad problem solving, achievements, teaching and collaboration.',
    topics: ['Competition', 'Problem solving', 'Teaching', 'Collaboration'],
  },
  {
    id: 'projects',
    title: 'Projects',
    summary: 'Software apps, programming experiments and things built independently and together.',
    topics: ['Apps', 'Programming experiments', 'Independent and collaborative work'],
  },
  {
    id: 'experience',
    title: 'Experience',
    summary: 'Teaching, leadership, extracurricular activities and contributions.',
    topics: ['Teaching', 'Leadership', 'Extracurricular activities', 'Contributions'],
  },
  {
    id: 'beyond',
    title: 'Beyond the Screen',
    summary: 'Tennis, photography, speedcubing and other personal interests.',
    topics: ['Tennis', 'Photography', 'Speedcubing', 'Personal interests'],
  },
] as const;

export type ChapterId = (typeof chapters)[number]['id'];

export const achievements = [
  'CMO QUALIFIER — 2027',
  'USAJMO QUALIFIER — 2025',
  'COMC 2026 — TOP 33',
];

export const contact = {
  githubUrl: 'https://github.com/CubeAlgo',
  linkedinUrl: '',
  email: '',
};

export const foldAnnotation = 'Ivory, cobalt and burgundy planes meet along an offset crease.';
