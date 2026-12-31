import type { Metadata } from 'next';
import { ChapterOpening } from '../components/chapter-opening';
import { projects } from '../content';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Software case studies for Alarm Clock, Deskly, Cubing Learning Platform and Echo.',
};

export default function ProjectsPage() {
  return (
    <article className="chapter-page projects-page inset">
      <ChapterOpening chapter="projects" />
      <div className="project-cases">
        {projects.map(({ title, diagram }, index) => (
          <section className="project-case" key={title} aria-labelledby={`case-${index}`}>
            <figure className="case-figure">
              <svg viewBox="0 0 86 72" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true">
                <path d={diagram} />
              </svg>
              <figcaption className="micro">Project illustration</figcaption>
            </figure>
            <div className="case-body">
              <h2 id={`case-${index}`}>{title}</h2>
              <dl className="case-fields">
                {['Screenshots', 'Features', 'Technologies', 'Development story', 'Links'].map((label) => (
                  <div key={label}><dt>{label}</dt><dd>To be added</dd></div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
