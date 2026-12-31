'use client';

import { useState } from 'react';

type Vector = [number, number, number];
type Axis = 0 | 1 | 2;
type Face = { name: string; letter: string; axis: Axis; side: 1 | -1; color: string };
type Sticker = { id: string; position: Vector; normal: Vector; color: string };

const faces: Face[] = [
  { name: 'Front', letter: 'F', axis: 2, side: 1, color: '#439382' },
  { name: 'Right', letter: 'R', axis: 0, side: 1, color: '#c44055' },
  { name: 'Up', letter: 'U', axis: 1, side: 1, color: '#f5f0e5' },
  { name: 'Back', letter: 'B', axis: 2, side: -1, color: '#4d78db' },
  { name: 'Left', letter: 'L', axis: 0, side: -1, color: '#de8052' },
  { name: 'Down', letter: 'D', axis: 1, side: -1, color: '#e5c565' },
];

function makeCube(): Sticker[] {
  return faces.flatMap(({ axis, side, color, letter }) =>
    [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => {
      const position: Vector = [0, 0, 0];
      position[axis] = side;
      position[(axis + 1) % 3] = a;
      position[(axis + 2) % 3] = b;
      const normal: Vector = [0, 0, 0];
      normal[axis] = side;
      return { id: `${letter}${a}${b}`, position, normal, color };
    })),
  );
}

function rotate(vector: Vector, axis: Axis, direction: number): Vector {
  const first = (axis + 1) % 3;
  const second = (axis + 2) % 3;
  const result: Vector = [...vector];
  result[first] = -direction * vector[second];
  result[second] = direction * vector[first];
  return result;
}

function rotateSticker(sticker: Sticker, axis: Axis, direction: number): Sticker {
  return { ...sticker, position: rotate(sticker.position, axis, direction), normal: rotate(sticker.normal, axis, direction) };
}

function polygon({ position, normal }: Sticker) {
  const axis = normal.findIndex(Boolean);
  const first = (axis + 1) % 3;
  const second = (axis + 2) % 3;
  return [[-.45, -.45], [.45, -.45], [.45, .45], [-.45, .45]].map(([a, b]) => {
    const point = [...position];
    point[axis] += normal[axis] * .5;
    point[first] += a;
    point[second] += b;
    const [x, y, z] = point;
    return `${120 + 29 * (x - z)},${107 - 32 * y + 15.5 * (x + z)}`;
  }).join(' ');
}

export function Cube() {
  const [stickers, setStickers] = useState(makeCube);
  const [moves, setMoves] = useState(0);
  const visible = stickers.filter(({ normal }) => normal.includes(1));

  function turn({ axis, side }: Face) {
    setStickers((current) => current.map((sticker) =>
      sticker.position[axis] === side ? rotateSticker(sticker, axis, -side) : sticker,
    ));
    setMoves((count) => count + 1);
  }

  return (
    <div className="cube">
      <svg viewBox="0 0 240 214" role="img" aria-label="Isometric view of the speedcube">
        {visible.map((sticker) => <polygon key={sticker.id} points={polygon(sticker)} fill={sticker.color} stroke="#202637" strokeWidth="1.1" />)}
      </svg>
      <div className="cube-controls micro" aria-label="Cube controls" role="group">
        {faces.map((face) => <button key={face.letter} type="button" onClick={() => turn(face)} aria-label={`Turn ${face.name.toLowerCase()} face clockwise`}>{face.letter}</button>)}
      </div>
      <div className="cube-controls micro">
        <button type="button" onClick={() => setStickers((current) => current.map((sticker) => rotateSticker(sticker, 1, 1)))}>Rotate view</button>
        <button type="button" onClick={() => { setStickers(makeCube()); setMoves(0); }}>Reset cube</button>
        <output aria-live="polite">{moves} {moves === 1 ? 'move' : 'moves'}</output>
      </div>
    </div>
  );
}
