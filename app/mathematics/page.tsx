import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { MathematicsActivities } from './activities';
import './mathematics.css';

export const metadata: Metadata = {
  title: 'Mathematics',
  description: 'Competition results, olympiad problem solving, problem setting and teaching.',
};

const individualResults = [
  ['2027', 'CMO', 'Qualifier'],
  ['2026', 'COMC', 'Top 33'],
  ['2026', 'CSMC', 'Honour Roll'],
  ['2025', 'USAJMO', 'Qualifier'],
  ['2025', 'Hypatia', '35/40 · ~top 2.5%'],
  ['2024', 'Fermat', '142/150 · ~top 2.5%'],
  ['—', 'Euclid', '78/100'],
  ['Grade 11', 'AIME', '10'],
  ['Grade 10', 'AIME', '12'],
];

const teamResults = [
  ['2026', 'HMMT November Guts', '5th place'],
  ['2025', 'HMMT November Guts', '5th place'],
  ['2025', 'HMMT Team', 'Top 10'],
];

function ResultsTable({ caption, results }: { caption: string; results: string[][] }) {
  return (
    <table className="mathematics-results">
      <caption>{caption}</caption>
      <thead>
        <tr><th scope="col">Year / grade</th><th scope="col">Contest</th><th scope="col">Result</th></tr>
      </thead>
      <tbody>
        {results.map(([year, contest, result]) => (
          <tr key={`${year}-${contest}`}>
            <td>{year}</td><th scope="row">{contest}</th><td>{result}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function MathematicsPage() {
  return (
    <article className="chapter-page math-page inset">
      <ChapterOpening chapter="mathematics" />
      <section className="math-archive" aria-labelledby="results-title">
        <h2 id="results-title">Competition archive</h2>
        <div className="mathematics-records">
          <ResultsTable caption="Individual results" results={individualResults} />
          <ResultsTable caption="Team results" results={teamResults} />
          <div className="mathematics-recognition">
            <h3>Academic recognition</h3>
            <p>High School Silver Award</p>
            <p>Scores of 4 or higher in AP Calculus BC, AP Statistics, AP Physics A, and AP Computer Science A.</p>
          </div>
        </div>
      </section>
      <section className="math-archive" aria-labelledby="practice-title">
        <h2 id="practice-title">Mathematical practice</h2>
        <div className="mathematics-practice">
          <div>
            <h3>Problem setting</h3>
            <p>At the Ontario Competitive Mathematics Committee (OCMC), I work with eight other setters to write original OMC and OIME problems for about 300 Ontario students. I review solutions and consider each problem’s difficulty, placement, and accessibility. Several of my problems have been selected, including problems 22 and 24 on this year’s OMC.</p>
          </div>
          <div>
            <h3>Teaching</h3>
            <p>Since June 2026, I’ve taught MCM 45 at Leading Aces Academy and occasionally substituted for ME15 and ME25. I typically teach classes of 8–15 students. To make sense of an unfamiliar problem, we sometimes start by trying cases or using brute force, then look for a more elegant solution. Students discuss their own approaches and point out when one works better.</p>
          </div>
        </div>
      </section>
      <MathematicsActivities />
    </article>
  );
}
