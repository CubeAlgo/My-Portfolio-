export const portfolio = {
  firstName: 'Avneet',
  lastName: 'Prakash',
  descriptor: 'Selected work, experiences & interests.',
};

export const chapters = [
  {
    id: 'mathematics',
    title: 'Mathematics',
    summary: 'Competitive mathematics, olympiad problem solving and teaching.',
    topics: ['Competition', 'Problem solving', 'Teaching'],
    detail: 'Olympiad problem solving, teaching and collaboration.',
  },
  {
    id: 'projects',
    title: 'Projects',
    summary: 'Software projects and experiments.',
    topics: ['Software', 'Experiments'],
    detail: 'Apps and programming experiments built independently and in collaboration.',
  },
  {
    id: 'experience',
    title: 'Experience',
    summary: 'Teaching, leadership and extracurricular contributions.',
    topics: ['Teaching', 'Leadership', 'Contributions'],
  },
  {
    id: 'beyond',
    title: 'Beyond the Screen',
    summary: 'Tennis, photography and speedcubing.',
    topics: ['Tennis', 'Photography', 'Speedcubing'],
  },
] as const;

export type ChapterId = (typeof chapters)[number]['id'];

export const achievements = [
  { year: '2027', contest: 'CMO', result: 'QUALIFIER' },
  { year: '2025', contest: 'USAJMO', result: 'QUALIFIER' },
  { year: '2026', contest: 'COMC', result: 'TOP 33' },
];

export const contact = {
  githubUrl: 'https://github.com/CubeAlgo',
  linkedinUrl: '',
  email: '',
};

export const foldAnnotation = 'Ivory, cobalt and burgundy planes meet along an offset crease.';
