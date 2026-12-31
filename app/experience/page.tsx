import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { Classroom } from './classroom';
import { ProblemVault } from './problem-vault';
import './experience.css';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Mathematics teaching, original contest problems, school club leadership, and varsity tennis.',
};

const archive = [
  {
    id: 'teaching',
    title: 'Teaching and problem setting',
    entries: [
      {
        id: 'leading-aces',
        title: 'Leading Aces Academy',
        role: 'Mathematics Instructor',
        period: <><time dateTime="2026-06">June 2026</time>–present</>,
        description: 'I teach MCM 45, a mock AIME class of 8–15 students. I sometimes lead homework classes or substitute for ME15 and ME25. Each week I check course materials for mathematical correctness. In class, I start with a direct approach, then show a more elegant method and discuss why it works.',
      },
      {
        id: 'ocmc',
        title: 'Ontario Competitive Mathematics Committee',
        role: 'Problem Setter',
        period: <><time dateTime="2026-09">Sep 2026</time>–present</>,
        description: 'I work with eight other setters to write original OMC and OIME problems for about 300 students across Ontario schools. I review solutions and consider each problem’s difficulty, placement, and accessibility. I also contribute alternate solutions and help improve the contest structure.',
      },
    ],
  },
  {
    id: 'clubs',
    title: 'School clubs',
    entries: [
      {
        id: 'math-club',
        title: 'School Mathematics Club',
        role: 'Co-head',
        period: 'Member since grade 9 · Co-head since the start of grade 12',
        description: 'I’m one of five co-heads in a club of about 60 members. We run weekly problems and activities, prepare for CIMC, CSMC, and COMC, and discuss olympiad problems. We also run team contests inspired by HMMT Guts.',
      },
      {
        id: 'badminton',
        title: 'School Badminton Club',
        role: 'Co-head',
        description: 'I help run Friday sessions and share schedule updates. For the school doubles tournament, I help manage registration, pairings, the schedule, and scores.',
      },
    ],
  },
  {
    id: 'athletics',
    title: 'Athletics',
    entries: [
      {
        id: 'tennis',
        title: 'Tennis',
        role: 'Varsity doubles',
        period: 'Playing since grade 8',
        description: 'I qualified for the city championships in varsity doubles in grades 11 and 12.',
      },
    ],
  },
] as const;

const archiveDrawings = {
  'leading-aces': 'M8 11h48v30H8zM18 48h28M32 41v7M17 33l9-11 8 8 12-13m-7 0h7v7',
  ocmc: 'M8 48 32 9l24 39ZM16 35h32M20 48l19-27M44 48 25 21',
  'math-club': 'M32 7 55 21v26L32 60 9 47V21ZM9 21l23 13 23-13M32 34v26m-12-32 23-14M44 28v25',
  badminton: 'M27 39 15 52a5 5 0 0 1-7-7L21 33m6 6 28-17L38 7 21 33Zm-5-7 23-19m-19 24 24-19',
  tennis: 'M8 12h48v39H8zM8 19h48M8 44h48M32 12v39M21 19v25m22-25v25M21 32h22M49 7a3 3 0 1 0 0 .01',
};

export default function ExperiencePage() {
  return (
    <article className="chapter-page experience-page inset">
      <ChapterOpening chapter="experience" />
      {archive.map(({ id, title, entries }) => (
        <section className="experience-archive" key={id} aria-labelledby={id + '-title'}>
          <h2 id={id + '-title'}>{title}</h2>
          <div className="archive-entries">
            {entries.map((entry) => (
              <section className="archive-entry" id={entry.id} key={entry.id} aria-labelledby={entry.id + '-title'} tabIndex={-1}>
                <div className="archive-role">
                  <p className="micro">{entry.role}</p>
                  <h3 id={entry.id + '-title'}>{entry.title}</h3>
                </div>
                <svg className="archive-drawing" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
                  <path opacity=".36" strokeDasharray="2 3" d="M1 32h62M32 1v62" />
                  <path d={archiveDrawings[entry.id]} strokeLinejoin="round" strokeLinecap="round" />
                </svg>
                {'period' in entry && <p className="archive-period">{entry.period}</p>}
                <p className="archive-description">{entry.description}</p>
                {entry.id === 'leading-aces' && <a className="experience-link archive-vault-link" href="#classroom-title">Visit the classroom <span aria-hidden="true">↓</span></a>}
                {entry.id === 'ocmc' && <a className="experience-link archive-vault-link" href="#problem-vault">Explore the Problem Vault <span aria-hidden="true">↓</span></a>}
              </section>
            ))}
          </div>
          {id === 'teaching' && <><Classroom /><ProblemVault /></>}
        </section>
      ))}
    </article>
  );
}
