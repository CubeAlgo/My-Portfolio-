import type { Metadata } from 'next';
import Link from 'next/link';
import '../achievements.css';

export const metadata: Metadata = {
  title: 'Other Academics & Sports',
  description: 'USACO Silver, school and AP recognition, and varsity doubles tennis.',
};

export default function OtherAchievementsPage() {
  return (
    <article className="chapter-page achievements-page inset">
      <header className="chapter-opening achievements-opening">
        <Link className="micro achievements-back" href="/achievements"><span aria-hidden="true">←</span> Achievements</Link>
        <h1>Other Academics &amp; Sports</h1>
      </header>
      <section className="achievement-record" aria-labelledby="achievement-programming">
        <h2 id="achievement-programming">Programming</h2>
        <div>
          <h3>USACO Silver</h3>
          <p>Reached the Silver division of the USA Computing Olympiad in Grade 10.</p>
        </div>
      </section>
      <section className="achievement-record" aria-labelledby="achievement-academics">
        <h2 id="achievement-academics">Academic recognition</h2>
        <div>
          <h3>High School Silver Award</h3>
          <p>Scores of 4 or higher in AP Calculus BC, AP Statistics, AP Physics, and AP Computer Science A.</p>
          <h3>Mathematics contest distinctions</h3>
          <ul className="achievement-record-links">
            <li><Link href="/mathematics#grade-8">CKMC bronze in Grade 8</Link></li>
            <li><Link href="/mathematics#grade-9">CKMC gold · 1st in Canada in Grade 9</Link></li>
            <li>
              CEMC Honour Rolls in <Link href="/mathematics#grade-10">Fermat</Link>,{' '}
              <Link href="/mathematics#grade-11">Hypatia</Link>, and{' '}
              <Link href="/mathematics#grade-12">CSMC</Link>
            </li>
          </ul>
        </div>
      </section>
      <section className="achievement-record" aria-labelledby="achievement-tennis">
        <h2 id="achievement-tennis">Athletics</h2>
        <div>
          <h3>Varsity doubles tennis</h3>
          <p>Qualified for the city championships in Grades 11 and 12.</p>
        </div>
      </section>
    </article>
  );
}
