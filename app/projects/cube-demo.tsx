'use client';

import { useState } from 'react';

import { faceNormal, faces, makeCube, turn, type Face, type Vector } from '../beyond/cube-state';

const panels = [
  { face: faces[0], column: 1, row: 0, right: [1, 0, 0], down: [0, 0, 1] },
  { face: faces[4], column: 0, row: 1, right: [0, 0, 1], down: [0, -1, 0] },
  { face: faces[2], column: 1, row: 1, right: [1, 0, 0], down: [0, -1, 0] },
  { face: faces[1], column: 2, row: 1, right: [0, 0, -1], down: [0, -1, 0] },
  { face: faces[5], column: 3, row: 1, right: [-1, 0, 0], down: [0, -1, 0] },
  { face: faces[3], column: 1, row: 2, right: [1, 0, 0], down: [0, 0, -1] },
] satisfies { face: Face; column: number; row: number; right: Vector; down: Vector }[];

const steps = [
  { face: faces[2], label: 'Front', notation: 'F′' },
  { face: faces[0], label: 'Top', notation: 'U′' },
  { face: faces[1], label: 'Right', notation: 'R′' },
];

const scrambled = [...steps].reverse().reduce((state, { face }) => turn(state, face, true), makeCube());

function dot(a: Vector, b: Vector) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

export function CubeDemo() {
  const [progress, setProgress] = useState(0);
  const stickers = steps.slice(0, progress).reduce((state, { face }) => turn(state, face, false), scrambled);
  const next = steps[progress];

  return (
    <section className="case-preview demo-panel cube-panel" aria-labelledby="cube-demo-title">
      <div className="cube-board">
        <svg viewBox="0 0 344 253" role="img" aria-labelledby="cube-net-title cube-net-description">
          <title id="cube-net-title">3×3 cube net</title>
          <desc id="cube-net-description">{panels.map(({ face, down, right }) => {
            const grid = stickers.filter(({ normal }) => dot(normal, faceNormal(face)) === 1).sort((a, b) =>
              (dot(a.position, down) - dot(b.position, down)) * 3 +
              dot(a.position, right) - dot(b.position, right));
            return `${face.letter} face, rows from top left: ${grid.map(({ face }) => face.letter).join(' ')}.`;
          }).join(' ')}</desc>
          {panels.map(({ face, column, row, right, down }) => (
            <g key={face.letter} transform={`translate(${column * 86 + 1} ${row * 84 + 1})`}>
              {stickers.filter(({ normal }) => dot(normal, faceNormal(face)) === 1).map(({ id, position, face: home }) => {
                const x = (dot(position, right) + 1) * 25;
                const y = (dot(position, down) + 1) * 25;
                return (
                  <g key={id} transform={`translate(${x} ${y})`}>
                    <rect width="23" height="23" rx="2" fill={home.color} stroke="#25382e" />
                    <text x="11.5" y="15.5" fill={home.ink} textAnchor="middle">{home.letter}</text>
                  </g>
                );
              })}
            </g>
          ))}
        </svg>
      </div>
      <div className="demo-body">
        <h3 id="cube-demo-title">Undo a three-turn scramble</h3>
        <p>Follow the turns one at a time. Sticker letters identify each sticker’s home face.</p>
        <p className="demo-status" role="status">{next ? `Step ${progress + 1} of 3. Turn the ${next.label.toLowerCase()} face counterclockwise as you look at it.` : 'Cube solved. All six faces match.'}</p>
        <div className="demo-actions">
          <button type="button" aria-disabled={!next} onClick={() => next && setProgress(progress + 1)}>
            {next ? `Turn ${next.label.toLowerCase()} counterclockwise (${next.notation})` : 'Turns complete'}
          </button>
          <button type="button" onClick={() => setProgress(0)}>Reset cube</button>
        </div>
      </div>
    </section>
  );
}
