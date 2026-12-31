import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { teamPhotographs } from '../content';
import { TimelineAnchors, TimelineLink } from './timeline-link';
import { ChapterOpening } from '../components/chapter-opening';
import './mathematics.css';

export const metadata: Metadata = {
  title: 'Mathematics',
  description: 'A Grade 8–12 timeline of math contests, olympiad qualifications, and team results.',
};

const highlights = [
  {
    title: 'CMO 2027',
    result: 'Qualifier',
    description: 'Qualifying for the Canadian Mathematical Olympiad was the result of years of contest preparation. My score of 62.5/80 on the 2026 COMC placed 33rd in Canada and earned the qualification.',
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
    result: 'Fermat · Hypatia · CSMC',
    description: 'I made the Honour Roll on three University of Waterloo CEMC contests across three grades: Fermat (142/150), Hypatia (35/40), and CSMC (53/60).',
    grades: [10, 11, 12],
  },
];

const timeline = [
  {
    grade: 8,
    title: 'First math contests',
    description: 'I started competing with the AMC 8 and the Canadian Math Kangaroo Contest.',
    results: [
      ['AMC 8', '18/25'],
      ['CKMC', 'Bronze'],
    ],
  },
  {
    grade: 9,
    title: 'Preparing more seriously',
    description: 'Finishing first in Canada on the CKMC was a turning point. I started making more time to work through contest problems and learn techniques I could use on unfamiliar questions.',
    results: [
      ['CKMC', 'Gold · 1st in Canada'],
    ],
  },
  {
    grade: 10,
    title: 'Qualifying for USAJMO',
    description: 'Strong results on the AMC 10 and AIME took me to USAJMO, my first major olympiad qualification. I was exploring competitive programming alongside math and reached USACO Silver.',
    results: [
      ['USAJMO 2025', 'Qualifier'],
      ['Fermat 2024', '142/150 · Honour Roll'],
    ],
  },
  {
    grade: 11,
    title: 'Competing as a team',
    description: 'Hypatia was a chance to work through an individual contest, while HMMT and ARML asked me to solve problems as part of a team. At HMMT November, we placed in both the Guts and Team rounds.',
    results: [
      ['HMMT November Guts', '5th place'],
      ['HMMT November Team', '10th place'],
      ['Hypatia', '35/40 · Honour Roll'],
      ['ARML', '2nd overall · Team'],
    ],
  },
  {
    grade: 12,
    title: 'Qualifying for the CMO',
    description: 'My 2026 COMC result earned a place at the 2027 Canadian Mathematical Olympiad. My team also placed 5th in the HMMT November Guts round again.',
    results: [
      ['COMC 2026', '62.5/80 · 33rd in Canada'],
      ['CMO 2027', 'Qualifier'],
      ['CSMC 2026', '53/60 · Honour Roll'],
      ['HMMT November Guts', '5th place'],
    ],
  },
];

export default function MathematicsPage() {
  return (
    <article className="chapter-page math-page inset">
      <Link className="micro branch-back" href="/achievements">← Achievements</Link>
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
      <section className="math-timeline math-section" aria-labelledby="math-timeline">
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
        <ol className="math-timeline-list">
          {timeline.map(({ grade, title, description, results }) => (
            <li className="math-grade" key={grade}>
              <details id={`grade-${grade}`}>
                <summary className="math-grade-summary">
                  <span className="math-grade-number"><span className="micro">Grade</span>{grade}</span>
                  <span className="math-grade-title">{title}</span>
                </summary>
                <div className="math-grade-body">
                  <p>{description}</p>
                  <div>
                    <dl className="math-grade-results">
                      {results.map(([contest, result]) => (
                        <div key={contest}><dt>{contest}</dt><dd>{result}</dd></div>
                      ))}
                      {grade === 10 && <div><dt>USACO</dt><dd><Link href="/achievements/other#achievement-programming">Silver division</Link></dd></div>}
                    </dl>
                    {teamPhotographs[grade]?.length ? (
                      <div className="math-gallery">
                        {teamPhotographs[grade]?.map((image) => (
                          <figure className="math-gallery-slot" key={image.src}>
                            <a href={image.src} target="_blank" rel="noreferrer"><Image src={image.src} alt={image.alt} width={image.width} height={image.height} /></a>
                            <figcaption>{image.caption}</figcaption>
                          </figure>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section className="math-archive" aria-labelledby="math-index">
        <h2 id="math-index">Results index</h2>
        <div className="math-index">
          <dl className="math-grade-results">
            <div><dt>AIME <span className="micro">Grade 10</span></dt><dd>12</dd></div>
            <div><dt>AIME <span className="micro">Grade 11</span></dt><dd>10</dd></div>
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
