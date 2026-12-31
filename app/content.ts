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

export const contact = {
  githubUrl: 'https://github.com/CubeAlgo',
  linkedinUrl: 'https://www.linkedin.com/in/avneet-prakash-5b9663301/',
  aopsUrl: 'https://artofproblemsolving.com/community/my-aops',
  email: 'avneetprak@gmail.com',
};

export const foldAnnotation = 'An interactive sculpture of folded ivory, cobalt and burgundy planes.';


type Photograph = { src: string; alt: string; width: number; height: number; caption: string };
export const photographs: readonly Photograph[] = [];
