import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { achievements } from '../content';

export const metadata: Metadata = {
  title: 'Mathematics',
  description: 'Competition results, olympiad problem solving, problem setting and teaching.',
};

export default function MathematicsPage() {
  return (
    <article className="chapter-page math-page inset">
      <ChapterOpening chapter="mathematics" />
      <section className="math-archive" aria-labelledby="results-title">
        <h2 id="results-title">Competition archive</h2>
        <div>
          <table className="results-table">
            <caption>Individual results</caption>
            <thead><tr><th scope="col">Year</th><th scope="col">Contest</th><th scope="col">Result</th></tr></thead>
            <tbody>
              {achievements.map(({ year, contest, result }) => (
                <tr key={contest}><td>{year}</td><th scope="row">{contest}</th><td>{result}</td></tr>
              ))}
            </tbody>
          </table>
          <dl className="archive-notes">
            <div><dt>Team results</dt><dd>Results to be added.</dd></div>
            <div><dt>AP recognition</dt><dd>Details to be added.</dd></div>
          </dl>
        </div>
      </section>
      <section className="math-archive math-practice" aria-labelledby="practice-title">
        <h2 id="practice-title">Mathematical practice</h2>
        <div className="math-notes">
          <div><h3>Olympiad problem solving</h3><p>Competitive mathematics, geometric constructions and collaborative problem solving.</p></div>
          <div><h3>Problem setting</h3><p>Contributing problems for OCMC.</p></div>
          <div><h3>Teaching</h3><p>Teaching mathematics through Leading Aces Academy.</p></div>
          <div><h3>Interactive classroom</h3><p>A place for worked examples and guided practice.</p></div>
          <div><h3>Problem Vault</h3><p>A place for problems, hints and solutions.</p></div>
        </div>
      </section>
    </article>
  );
}
