import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ChapterOpening } from '../components/chapter-opening';
import { AlarmDemo } from './alarm-demo';
import { CubeDemo } from './cube-demo';
import { ProjectDrawing } from './project-drawing';
import './projects.css';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Software case studies for Deskly, Alarm Clock, Cubing Learning Platform and Echo.',
};

const caseStudies = [
  {
    id: 'deskly',
    title: 'Deskly',
    field: 'Classroom seating and student management',
    overview: 'Deskly helps teachers turn a class roster and individual student needs into a seating plan they can compare, adjust and save.',
    problem: 'Planning a classroom means balancing who needs to sit near the front, which students should sit together or apart, and how the room is laid out. A change to the roster can force a teacher to revisit all three.',
    features: [
      'Manage class rosters and save student characteristics such as visibility, hearing, behaviour and seating preferences.',
      'Compare five scored arrangements, move students and tables on the classroom map, and lock seats before generating new options.',
      'Save room layouts and named plans. Copy students between classes with their settings and rules between copied students.',
      'Generate balanced groups for class activities with Group Maker.',
    ],
    technologies: 'React 18, TypeScript, Vite and lucide-react. Browser storage by default, with optional Supabase support.',
    development: 'Built with Conner as the AlgoHawk Team. Teacher feedback and testing helped improve the classroom workflow. The seating engine scores candidate arrangements against front-seat needs, behaviour balance and pairing rules before presenting five distinct options.',
    links: [
      { label: 'Open Deskly', href: 'https://classroom-desk-manager.vercel.app' },
      { label: 'Deskly on GitHub', href: 'https://github.com/CubeAlgo/Classroom-Desk-Manager' },
    ],
  },
  {
    id: 'alarm-clock',
    title: 'Alarm Clock',
    field: 'Alarm and standalone game',
    overview: 'A loud alarm with a built-in game that must be completed to dismiss it. The game can also be played on its own.',
    problem: 'An ordinary alarm can be dismissed with a single tap. Finishing a short game makes turning this one off an active decision.',
    features: [
      'A ringing alarm that keeps going until the player completes a round.',
      'A standalone mode for playing the same game without scheduling an alarm.',
    ],
    technologies: 'The portfolio demo uses React and Web Audio. The original implementation stack is undocumented here.',
    development: 'The browser demo pairs a five-second timer with a pattern game. It uses the same round in both modes so the dismissal mechanic can be tried with sound or played independently.',
  },
  {
    id: 'cubing',
    title: 'Cubing Learning Platform',
    field: 'Interactive 3×3 practice',
    overview: 'An interactive learning platform focused on the 3×3 cube, with solving practice and room to work through individual steps.',
    problem: 'When an entire solve is taught at once, it can be hard to see what a single turn changed. Practising each step in isolation makes its effect easier to follow.',
    features: [
      'Practice solving the 3×3 and working through individual steps.',
      'Algorithm learning and speed practice are planned.',
    ],
    technologies: 'The portfolio demo uses React, TypeScript and SVG to draw the cube and update its stickers after each turn. The platform stack is undocumented here.',
    development: 'The current scope is the 3×3. The exercise here demonstrates step-by-step practice with a short scramble and three guided turns.',
  },
  {
    id: 'echo',
    title: 'Echo',
    field: 'Team project',
    overview: 'Echo is a team project.',
    problem: 'The team’s problem statement has yet to be documented here.',
    features: ['Feature details have yet to be documented here.'],
    technologies: 'The technology stack has yet to be documented here.',
    development: 'The development timeline and individual contributions have yet to be documented here.',
  },
] as const;

const previews: Record<(typeof caseStudies)[number]['id'], ReactNode> = {
  deskly: (
    <figure className="case-preview">
      <ProjectDrawing kind="deskly" />
      <figcaption>Illustrated seating plan with sample students. Try the live app to build and adjust a classroom.</figcaption>
    </figure>
  ),
  'alarm-clock': <AlarmDemo />,
  cubing: <CubeDemo />,
  echo: (
    <figure className="case-preview">
      <ProjectDrawing kind="echo" />
      <figcaption>Custom title artwork for Echo. A screenshot or demo has yet to be documented here.</figcaption>
    </figure>
  ),
};

export default function ProjectsPage() {
  return (
    <article className="chapter-page projects-page inset">
      <ChapterOpening chapter="projects" />
      <nav className="project-index" aria-label="Case studies">
        {caseStudies.map(({ id, title }) => <a key={id} href={'#' + id}>{title} <span aria-hidden="true">↓</span></a>)}
      </nav>
      {caseStudies.map((study) => (
        <section className="study" id={study.id} key={study.id} aria-labelledby={study.id + '-title'}>
          <header className="study-heading">
            <p className="micro">{study.field}</p>
            <h2 id={study.id + '-title'}>{study.title}</h2>
            <p>{study.overview}</p>
            {'links' in study && (
              <div className="study-links">
                {study.links.map(({ href, label }) => <a key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>)}
              </div>
            )}
          </header>
          <div className="study-layout">
            {previews[study.id]}
            <dl className="study-notes">
              <div><dt>Problem</dt><dd>{study.problem}</dd></div>
              <div><dt>Features</dt><dd><ul>{study.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></dd></div>
              <div><dt>Technology</dt><dd>{study.technologies}</dd></div>
              <div><dt>Development</dt><dd>{study.development}</dd></div>
            </dl>
          </div>
        </section>
      ))}
    </article>
  );
}
