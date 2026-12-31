import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ChapterOpening } from '../components/chapter-opening';
import { teamPhotographs } from '../content';
import { TimelineAnchors, TimelineLink } from './timeline-link';
import './mathematics.css';

export const metadata: Metadata = {
  title: 'Mathematics',
  description: 'A Grade 8–12 timeline of math contests, olympiad qualifications, and team results.',
};

const highlights = [
  {
    title: 'CMO 2027',
    result: 'Qualifier',
    description: 'My score of 62.5/80 on the 2026 COMC placed 33rd in Canada and earned me a place at the Canadian Mathematical Olympiad.',
    grades: [12],
  },
  {
    title: 'USAJMO 2025',
    result: 'Qualifier',
    description: 'I qualified for the USA Junior Mathematical Olympiad through the AMC 10 and AIME in Grade 10, scoring 12 on the AIME.',
    grades: [10],
  },
  {
    title: 'CEMC Honour Rolls',
    result: 'CSMC 53/60 · Hypatia 35/40 · Fermat 142/150',
    description: 'I made the University of Waterloo CEMC Honour Roll on Fermat in Grade 10, Hypatia in Grade 11, and CSMC in Grade 12.',
    grades: [10, 11, 12],
  },
];

type GradeEntry = {
  grade: number;
  title: string;
  description: string;
  detail: string;
  results: readonly { contest: string; score: string; href?: string; featured?: boolean }[];
};

const timeline: readonly GradeEntry[] = [
  {
    grade: 8,
    title: 'First math contests',
    description: 'I started competing in math with the AMC 8 and the Canadian Math Kangaroo Contest.',
    detail: 'AMC stands for American Mathematics Competitions. CKMC is the Canadian Math Kangaroo Contest.',
    results: [
      { contest: 'AMC 8', score: '18/25' },
      { contest: 'CKMC', score: 'Bronze' },
    ],
  },
  {
    grade: 9,
    title: 'Training more seriously',
    description: 'Placing first in Canada on the CKMC was a turning point. I started spending much more time training for contests.',
    detail: 'I worked through more contest problems and built up techniques I could use on unfamiliar questions.',
    results: [
      { contest: 'CKMC', score: 'Gold · 1st in Canada' },
    ],
  },
  {
    grade: 10,
    title: 'My first olympiad',
    description: 'The AMC 10 and a 12 on the AIME took me to USAJMO. I also made the Fermat Honour Roll and reached USACO Silver.',
    detail: 'USAJMO is the USA Junior Mathematical Olympiad. I was exploring competitive programming alongside math contests, competing in the USA Computing Olympiad as well.',
    results: [
      { contest: 'USAJMO 2025', score: 'Qualifier' },
      { contest: 'AIME', score: '12' },
      { contest: 'Fermat 2024', score: '142/150 · Honour Roll' },
      { contest: 'USACO', score: 'Silver division', href: '/achievements/other#achievement-programming' },
    ],
  },
  {
    grade: 11,
    title: 'Competing as a team',
    description: 'I added team contests to my individual schedule. We placed in both the Guts and Team rounds at HMMT November and finished second overall at ARML.',
    detail: 'The ARML result was an overall team finish. At HMMT November, the Guts and Team rounds were ranked separately.',
    results: [
      { contest: 'HMMT November Guts', score: '5th place' },
      { contest: 'HMMT November Team', score: '10th place' },
      { contest: 'ARML', score: '2nd overall · Team' },
      { contest: 'Hypatia', score: '35/40 · Honour Roll' },
      { contest: 'AIME', score: '10' },
    ],
  },
  {
    grade: 12,
    title: 'Qualifying for the CMO',
    description: 'Finishing 33rd in Canada on the COMC earned me a place at the 2027 Canadian Mathematical Olympiad.',
    detail: 'My team returned to HMMT November and placed fifth in the Guts round again.',
    results: [
      { contest: 'COMC 2026', score: '62.5/80 · 33rd in Canada' },
      { contest: 'CMO 2027', score: 'Qualifier', featured: true },
      { contest: 'CSMC 2026', score: '53/60 · Honour Roll' },
      { contest: 'HMMT November Guts', score: '5th place' },
    ],
  },
];

export default function MathematicsPage() {
  return (
    <article className="chapter-page math-page inset">
      <Link className="math-back" href="/achievements"><span aria-hidden="true">←</span> Back to achievements</Link>
      <ChapterOpening chapter="mathematics" />

      <section className="math-archive" aria-labelledby="math-highlights">
        <h2 id="math-highlights">Featured achievements</h2>
        <div className="math-features">
          {highlights.map(({ title, result, description, grades }) => (
            <details className="math-feature" key={title}>
              <summary>
                <span className="math-feature-title">{title}</span>
                <span className="micro math-feature-result">{result}</span>
              </summary>
              <div className="math-feature-body">
                <p>{description}</p>
                <ul className="math-grade-links">
                  {grades.map((grade) => (
                    <li key={grade}><TimelineLink grade={grade}>Grade {grade} <span aria-hidden="true">↓</span></TimelineLink></li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>

      <TimelineAnchors />
      <section className="math-section" aria-labelledby="math-timeline">
        <header className="math-timeline-header">
          <h2 id="math-timeline">Competition timeline</h2>
          <nav aria-label="Jump to a grade">
            <ul className="math-grade-links">
              {timeline.map(({ grade }) => (
                <li key={grade}><TimelineLink grade={grade}>Grade {grade}</TimelineLink></li>
              ))}
            </ul>
          </nav>
        </header>
        <ol className="math-timeline-list" role="list">
          {timeline.map(({ grade, title, description, detail, results }) => {
            const photos = teamPhotographs[grade];

            return (
              <li className="math-grade" id={`grade-${grade}`} key={grade} tabIndex={-1}>
                <span className="math-stage" aria-hidden="true" />
                <div className="math-grade-content">
                  <header className="math-grade-heading">
                    <p className="micro">Grade {grade}</p>
                    <h3>{title}</h3>
                  </header>
                  <div className="math-grade-overview">
                    <p>{description}</p>
                    <dl className="math-grade-results">
                      {results.map(({ contest, score, href, featured }) => (
                        <div className={featured ? 'math-result-featured' : undefined} key={contest}>
                          <dt>{featured && <span aria-hidden="true">↳ </span>}{contest}</dt>
                          <dd>{href ? <Link href={href}>{score}</Link> : score}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <details className="math-grade-details">
                    <summary>{photos?.length ? 'Details and team photos' : 'Contest details'}</summary>
                    <div className="math-grade-detail-body">
                      <p>{detail}</p>
                      {!!photos?.length && (
                        <div className="math-gallery">
                          {photos.map(({ src, alt, width, height, caption }) => (
                            <figure key={src}>
                              <a href={src} aria-label={`View full-size photo: ${caption}`}>
                                <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 760px) 85vw, 560px" />
                              </a>
                              <figcaption>{caption}</figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="math-archive" aria-labelledby="math-index">
        <h2 id="math-index">Results index</h2>
        <div className="math-index">
          <dl className="math-grade-results">
            <div><dt>Euclid</dt><dd>78/100</dd></div>
          </dl>
          <p>For results from CKMC, CEMC, the olympiads, and team contests, <a href="#math-timeline">see the competition timeline</a>.</p>
        </div>
      </section>

      <section className="math-archive" aria-labelledby="math-practice">
        <h2 id="math-practice">Mathematical practice</h2>
        <ul className="math-practice-links">
          <li><Link href="/experience#leading-aces">Teaching at Leading Aces Academy <span aria-hidden="true">↗</span></Link></li>
          <li><Link href="/experience#problem-vault">Explore the Problem Vault <span aria-hidden="true">↗</span></Link></li>
        </ul>
      </section>
    </article>
  );
}
