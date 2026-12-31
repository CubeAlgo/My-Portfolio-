'use client';

import { useState } from 'react';
import { faceNormal, faces, isSolved, makeCube, rotate, scrambleCube, turn, type Face, type Sticker, type Vector } from '../beyond/cube-state';

const isometricX = Math.sqrt(3) / 2;

function project([x, y, z]: Vector) {
  return [150 + 42 * isometricX * (x - z), 133 + 42 * ((x + z) / 2 - y)];
}

function centerOf(position: Vector, normal: Vector): Vector {
  return [position[0] + normal[0] / 2, position[1] + normal[1] / 2, position[2] + normal[2] / 2];
}

function polygon(center: Vector, normal: Vector, radius: number) {
  const axis = normal.findIndex(Boolean);
  return [[-radius, -radius], [radius, -radius], [radius, radius], [-radius, radius]].map(([a, b]) => {
    const point: Vector = [...center];
    point[(axis + 1) % 3] += a;
    point[(axis + 2) % 3] += b;
    return project(point).join(',');
  }).join(' ');
}

// Screen right and screen down when looking straight at each face.
const faceReadingAxes: Record<Face['letter'], [Vector, Vector]> = {
  U: [[1, 0, 0], [0, 0, 1]],
  R: [[0, 0, -1], [0, -1, 0]],
  F: [[1, 0, 0], [0, -1, 0]],
  D: [[1, 0, 0], [0, 0, -1]],
  L: [[0, 0, 1], [0, -1, 0]],
  B: [[-1, 0, 0], [0, -1, 0]],
};

function describeFace(stickers: Sticker[], face: Face) {
  const [right, down] = faceReadingAxes[face.letter];
  const rows = [Array<string>(3), Array<string>(3), Array<string>(3)];
  for (const { normal, position: [x, y, z], face: origin } of stickers) {
    if (normal[face.axis] !== face.side) continue;
    const column = 1 + x * right[0] + y * right[1] + z * right[2];
    const row = 1 + x * down[0] + y * down[1] + z * down[2];
    rows[row][column] = origin.name;
  }
  return rows.map((row) => row.join(', ')).join(' / ');
}

export function Cube() {
  const [{ stickers, moves }, setPuzzle] = useState(() => ({ stickers: makeCube(), moves: 0 }));
  const [yaw, setYaw] = useState(0);
  const [underside, setUnderside] = useState(false);
  const [showLabels, setShowLabels] = useState(false);

  function view(vector: Vector): Vector {
    for (let step = 0; step < yaw; step++) vector = rotate(vector, 1, 1);
    return underside ? [vector[0], -vector[1], -vector[2]] : vector;
  }

  const visibleFaces = faces.filter((face) => view(faceNormal(face)).includes(1));
  const visibleStickers = stickers.map((sticker) => ({
    ...sticker, position: view(sticker.position), normal: view(sticker.normal),
  })).filter(({ normal }) => normal.includes(1));

  function play(face: Face, clockwise: boolean) {
    setPuzzle((current) => ({ stickers: turn(current.stickers, face, clockwise), moves: current.moves + 1 }));
  }

  function reset() {
    setPuzzle({ stickers: makeCube(), moves: 0 });
    setYaw(0);
    setUnderside(false);
  }

  return (
    <div className="beyond-cube">
      <figure className="beyond-cube-figure">
        <div className="beyond-cube-stage">
          <svg viewBox="0 0 300 286" role="img" aria-label={`Isometric cube showing ${visibleFaces.map(({ name }) => name.toLowerCase()).join(', ')} faces`}>
            <ellipse cx="150" cy="266" rx="72" ry="12" fill="#121827" opacity=".11" />
            {visibleFaces.map((face) => {
              const normal = view(faceNormal(face));
              return <polygon key={face.letter} points={polygon(centerOf(normal, normal), normal, 1.5)} fill="#252532" stroke="#252532" strokeWidth="1.5" />;
            })}
            {visibleStickers.map(({ id, position, normal, face }) => {
              const center = centerOf(position, normal);
              const [x, y] = project(center);
              return (
                <g key={id} data-sticker={id}>
                  <polygon points={polygon(center, normal, .451)} fill={face.color} />
                  {showLabels && <text x={x} y={y} fill={face.ink} textAnchor="middle" dominantBaseline="central">{face.letter}</text>}
                </g>
              );
            })}
          </svg>
        </div>
        <figcaption>
          <div className="beyond-view-tools">
            <button type="button" onClick={() => setYaw((current) => (current + 1) % 4)}>Rotate view</button>
            <button type="button" aria-pressed={underside} onClick={() => setUnderside((current) => !current)}>View underside</button>
            <button type="button" aria-pressed={showLabels} onClick={() => setShowLabels((current) => !current)}>Sticker labels</button>
          </div>
          <details className="beyond-face-readout">
            <summary>Read the cube state</summary>
            <p>Each sticker is named for its starting face. Rows go from top to bottom.</p>
            <dl>
              {faces.map((face) => <div key={face.letter}><dt>{face.name}</dt><dd>{describeFace(stickers, face)}</dd></div>)}
            </dl>
          </details>
        </figcaption>
      </figure>
      <div className="beyond-cube-panel">
        <output className="beyond-cube-status micro" aria-live="polite">
          <span>{isSolved(stickers) ? 'Solved' : 'Unsolved'}</span>
          <span>{moves} {moves === 1 ? 'move' : 'moves'}</span>
        </output>
        <div className="beyond-turns" role="group" aria-label="Face turns">
          {faces.map((face) => (
            <div className="beyond-turn-row" key={face.letter}>
              <span className="beyond-turn-name">
                <i style={{ backgroundColor: face.color }} aria-hidden="true" />
                {face.name}
              </span>
              <button type="button" onClick={() => play(face, true)} aria-label={`Turn ${face.name.toLowerCase()} face clockwise`}>{face.letter}</button>
              <button type="button" onClick={() => play(face, false)} aria-label={`Turn ${face.name.toLowerCase()} face counterclockwise`}>{face.letter}′</button>
            </div>
          ))}
        </div>
        <div className="beyond-cube-actions">
          <button type="button" onClick={() => setPuzzle({ stickers: scrambleCube(), moves: 0 })}>Scramble</button>
          <button type="button" onClick={reset}>Reset cube</button>
        </div>
      </div>
    </div>
  );
}
