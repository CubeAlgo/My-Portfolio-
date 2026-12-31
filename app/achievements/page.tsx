import type { Metadata } from 'next';
import Link from 'next/link';
import { ChapterDrawing } from '../components/chapter-drawing';
import './achievements.css';

export const metadata: Metadata = {
  title: 'Achievements',
  description: 'Mathematics competition results, programming, academic recognition, and varsity tennis.',
};

export default function AchievementsPage() {
  return (
    <article className="chapter-page achievements-page inset">
      <header className="chapter-opening achievements-opening">
        <h1>Achievements</h1>
      </header>
      <div className="achievement-areas">
        <Link className="achievement-area achievement-area--math" href="/mathematics">
          <ChapterDrawing chapter="mathematics" />
          <div className="achievement-area-copy">
            <h2>Mathematics</h2>
            <p>Olympiad qualifications, Honour Rolls, and team results from Grades 8–12.</p>
          </div>
          <span className="achievement-arrow" aria-hidden="true">↗</span>
        </Link>
        <Link className="achievement-area achievement-area--other" href="/achievements/other">
          <ChapterDrawing chapter="experience" />
          <div className="achievement-area-copy">
            <h2>Other Academics &amp; Sports</h2>
            <p>Competitive programming, academic recognition, and varsity tennis.</p>
          </div>
          <span className="achievement-arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}
