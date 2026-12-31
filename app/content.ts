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
  },
  {
    id: 'projects',
    title: 'Projects',
    summary: 'Software projects and experiments.',
  },
  {
    id: 'experience',
    title: 'Experience',
    summary: 'Teaching, leadership and extracurricular contributions.',
  },
  {
    id: 'beyond',
    title: 'Beyond the Screen',
    summary: 'Photography, speedcubing and interests away from the screen.',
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

export const foldAnnotation = 'An abstract geometric sculpture formed from intersecting folded planes. An ivory foundation meets cobalt and burgundy facets along an offset central crease, creating a structure that changes with every viewing angle.';

export const foldNotes = [
  'The broad base rises towards the offset crease, giving the composition its main diagonal.',
  'The cobalt face bends along a shared edge. Its narrow return makes the fold read as depth.',
  'Two burgundy surfaces cross the foundation. The change in tone traces the ridge between them.',
] as const;

export const projects = [
  { title: 'Alarm Clock', diagram: 'M12 12 23 3m51 9L63 3M43 14a24 24 0 1 0 0 48 24 24 0 0 0 0-48Zm0 10v15l13 7M24 59l-5 8m43-8 5 8' },
  { title: 'Deskly', diagram: 'M9 10h68v45H9Zm0 10h68M33 20v35M16 28h10m-10 7h10m15-7h27M41 36h27M41 44h19M34 63h19' },
  { title: 'Cubing Learning Platform', diagram: 'm43 5 29 15v31L43 66 14 51V20Zm0 30 29-15M14 20l29 15v31M24 25v31m10-26v31m19-31v31m10-36v31M14 30l29 15 29-15M14 41l29 15 29-15' },
  { title: 'Echo', diagram: 'M6 38h9l5-8 7 15 7-25 9 35 8-44 8 38 6-17 6 6h9M6 58h74M6 18h74' },
];

export const experiences = [
  { title: 'Leading Aces Academy', area: 'Mathematics teaching', description: 'Teaching mathematics through Leading Aces Academy.' },
  { title: 'OCMC', area: 'Problem setting', description: 'Contributing problems for OCMC.' },
  { title: 'School Mathematics Club', area: 'School club' },
  { title: 'School Badminton Club', area: 'School club' },
];

export const interests = ['Tennis', 'Cooking', 'Travel', 'Cycling', 'LEGO', 'Gardening', 'Books and games'];

type Photograph = { src: string; alt: string; width: number; height: number; caption: string };
export const photographs: readonly Photograph[] = [];
