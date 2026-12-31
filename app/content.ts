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


export type PortfolioImage = { src: string; alt: string; width: number; height: number; caption: string };

export const photographs: readonly PortfolioImage[] = [
  { src: '/gallery/cargo-ship.webp', alt: 'Cargo ship alongside industrial docks', width: 1488, height: 588, caption: 'Cargo ship at the docks' },
  { src: '/gallery/night-street.webp', alt: 'A person with an umbrella beside a car under a streetlight', width: 357, height: 648, caption: 'Streetlight in black and white' },
  { src: '/gallery/woodland-light.webp', alt: 'Sunlight through branches above a woodland bench', width: 477, height: 639, caption: 'Sun through the trees' },
];

export const legoPhotographs: readonly PortfolioImage[] = [];

export const teamPhotographs: Readonly<Partial<Record<number, readonly PortfolioImage[]>>> = {
  11: [{ src: '/gallery/arml-2026.webp', alt: 'ARML team in yellow shirts holding their awards', width: 619, height: 460, caption: '2026 ARML · 2nd overall' }],
  12: [{ src: '/gallery/hmmt-november.webp', alt: 'My HMMT team holding the Guts round award', width: 581, height: 417, caption: 'HMMT November · 5th in Guts' }],
};

export const problemPhotographs: readonly PortfolioImage[] = [
  { src: '/gallery/omc-2026-p22.webp', alt: 'Triangle angle-bisector problem with Avneet Prakash credited as proposer', width: 595, height: 162, caption: '2026 OMC · Problem 22' },
  { src: '/gallery/omc-2026-p24.webp', alt: 'Factorial divisibility problem with Avneet Prakash credited below the answer choices', width: 645, height: 151, caption: '2026 OMC · Problem 24' },
  { src: '/gallery/oime-2026-p4.webp', alt: 'Quadratic roots and reciprocal sum problem with Avneet Prakash credited as proposer', width: 611, height: 129, caption: '2026 OIME · Problem 4' },
  { src: '/gallery/oime-2025-p4.webp', alt: 'Positive integer pairs and divisibility problem with Avneet Prakash credited as proposer', width: 585, height: 122, caption: '2025 OIME · Problem 4' },
];
