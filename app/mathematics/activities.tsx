'use client';

import { useRef, useState } from 'react';
import { ClassroomDrawing, DoorwayDrawing, VaultDrawing } from './illustrations';

const categories = ['All', 'Geometry', 'Counting', 'Number theory'] as const;

const samples = [
  {
    category: 'Geometry',
    difficulty: 'Introductory',
    title: 'Half a rectangle',
    prompt: 'A rectangle measures 6 units by 4 units. A diagonal divides it into two triangles. What is the area of each triangle?',
    hint: 'Use the 6-unit side as the base of one triangle. How far is its opposite vertex from that side?',
    solution: 'Each triangle has base 6 and height 4, so its area is ½ × 6 × 4 = 12 square units.',
    diagram: true,
  },
  {
    category: 'Counting',
    difficulty: 'Intermediate',
    title: 'Two different colours',
    prompt: 'A box contains two red pencils, two blue pencils, and one green pencil. How many unordered pairs of individual pencils have different colours?',
    hint: 'Count red–blue, red–green, and blue–green pairs separately.',
    solution: 'There are 2 × 2 red–blue pairs, 2 × 1 red–green pairs, and 2 × 1 blue–green pairs. Adding them gives 8 pairs.',
    diagram: false,
  },
  {
    category: 'Number theory',
    difficulty: 'Introductory',
    title: 'Consecutive integers',
    prompt: 'Why is the product of two consecutive integers always even?',
    hint: 'Consider what happens when the first integer is odd.',
    solution: 'One of the integers is even because the parities alternate. Its factor of 2 also divides the product.',
    diagram: false,
  },
];

export function MathematicsActivities() {
  const doorButton = useRef<HTMLButtonElement>(null);
  const classroom = useRef<HTMLDialogElement>(null);
  const [classroomOpen, setClassroomOpen] = useState(false);
  const [vaultOpen, setVaultOpen] = useState(false);
  const [category, setCategory] = useState<(typeof categories)[number]>('All');

  return (
    <section className="mathematics-activities" aria-label="Interactive mathematics">
      <div className="mathematics-entrances">
        <button
          className="mathematics-entrance mathematics-entrance--classroom"
          type="button"
          ref={doorButton}
          aria-labelledby="classroom-card-title classroom-card-action"
          aria-haspopup="dialog"
          onClick={() => {
            classroom.current?.showModal();
            setClassroomOpen(true);
          }}
        >
          <DoorwayDrawing open={classroomOpen} />
          <span className="mathematics-entrance-copy">
            <span id="classroom-card-title" className="mathematics-entrance-title">Classroom</span>
            <span id="classroom-card-action" className="mathematics-entrance-action">Enter classroom <span aria-hidden="true">↗</span></span>
          </span>
        </button>
        <button
          className="mathematics-entrance mathematics-entrance--vault"
          type="button"
          aria-labelledby="vault-card-title vault-card-action"
          aria-expanded={vaultOpen}
          aria-controls="mathematics-vault-panel"
          onClick={() => setVaultOpen(!vaultOpen)}
        >
          <VaultDrawing />
          <span className="mathematics-entrance-copy">
            <span id="vault-card-title" className="mathematics-entrance-title">Problem Vault</span>
            <span id="vault-card-action" className="mathematics-entrance-action">{vaultOpen ? 'Close vault' : 'Open vault'} <span aria-hidden="true">{vaultOpen ? '↑' : '↓'}</span></span>
          </span>
        </button>
      </div>

      <dialog
        className="mathematics-classroom"
        ref={classroom}
        aria-labelledby="classroom-title"
        onClose={() => {
          setClassroomOpen(false);
          doorButton.current?.focus();
        }}
      >
        <div className="mathematics-classroom-header">
          <h2 id="classroom-title">Classroom</h2>
          <button type="button" className="mathematics-exit" autoFocus onClick={() => classroom.current?.close()}>
            <span aria-hidden="true">←</span> Exit classroom
          </button>
        </div>
        <div className="mathematics-classroom-scene">
          <ClassroomDrawing />
          {classroomOpen && (
            <div className="mathematics-classroom-transition" aria-hidden="true">
              <DoorwayDrawing open={classroomOpen} />
            </div>
          )}
        </div>
        <div className="mathematics-lesson">
          <h3>Inside MCM 45</h3>
          <p>At Leading Aces, I usually work with 8–15 students in MCM 45 and occasionally fill in for ME15 or ME25. When a problem is unfamiliar, we try a direct approach, compare it with a shorter method, and discuss the solutions students found themselves.</p>
          <p className="micro">Demonstration lesson</p>
          <h3>Count the pairs</h3>
          <p>Four students each shake hands with every other student once. How many handshakes are there?</p>
          <ol>
            <li><strong>Try it by hand.</strong> Label the students A, B, C, and D. Start with A and list AB, AC, and AD. Then list BC, BD, and CD. That gives six handshakes.</li>
            <li><strong>Look for a shortcut.</strong> Each of the four students shakes three hands. Multiply 4 by 3, then divide by 2 because each handshake was counted for both students.</li>
            <li><strong>Compare approaches.</strong> Which method would you use for ten students? How would you convince someone that your count includes every pair exactly once?</li>
          </ol>
        </div>
      </dialog>

      <section
        id="mathematics-vault-panel"
        className="mathematics-vault-panel"
        aria-labelledby="vault-card-title"
        hidden={!vaultOpen}
      >
        <p className="mathematics-vault-note">Demonstration exercises only.</p>
        <div className="mathematics-filters" role="group" aria-label="Filter by category">
          {categories.map((option) => (
            <button type="button" key={option} aria-pressed={option === category} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
        <div className="mathematics-problems">
          {samples.map((sample) => (
            <details className="mathematics-problem" key={sample.title} hidden={category !== 'All' && category !== sample.category}>
              <summary>
                <span className="mathematics-problem-title">{sample.title}</span>
                <span className="mathematics-problem-label">{sample.category} · {sample.difficulty}</span>
                <span className="mathematics-disclosure" aria-hidden="true" />
              </summary>
              <div className="mathematics-problem-body">
                <p>{sample.prompt}</p>
                {sample.diagram && (
                  <figure className="mathematics-problem-diagram">
                    <svg viewBox="0 0 270 130" role="img" aria-label="A rectangle six units wide and four units tall, cut by a diagonal from lower left to upper right">
                      <path d="M56 96 205 19v77Z" fill="#435b91" />
                      <path d="M56 19h149v77H56Zm0 77 149-77" fill="none" stroke="currentColor" strokeWidth="2" />
                      <g fill="currentColor" fontFamily="monospace" fontSize="16">
                        <text x="126" y="119">6</text><text x="33" y="64">4</text>
                      </g>
                    </svg>
                  </figure>
                )}
                <details><summary>Hint</summary><p>{sample.hint}</p></details>
                <details><summary>Solution</summary><p>{sample.solution}</p></details>
              </div>
            </details>
          ))}
        </div>
      </section>
    </section>
  );
}
