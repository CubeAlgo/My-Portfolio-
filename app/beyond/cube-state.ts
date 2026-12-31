export type Vector = [number, number, number];
export type Axis = 0 | 1 | 2;
export type Direction = 1 | -1;
export type LayerTurn = { axis: Axis; layer: -1 | 0 | 1; direction: Direction };

export const faces = [
  { name: 'Up', letter: 'U', axis: 1, side: 1, color: '#f5f0e5', ink: '#21212b' },
  { name: 'Right', letter: 'R', axis: 0, side: 1, color: '#ac364b', ink: '#fff' },
  { name: 'Front', letter: 'F', axis: 2, side: 1, color: '#247464', ink: '#fff' },
  { name: 'Down', letter: 'D', axis: 1, side: -1, color: '#e5c565', ink: '#21212b' },
  { name: 'Left', letter: 'L', axis: 0, side: -1, color: '#e68b59', ink: '#21212b' },
  { name: 'Back', letter: 'B', axis: 2, side: -1, color: '#375fae', ink: '#fff' },
] as const;

export type Face = typeof faces[number];
export type Sticker = { id: string; position: Vector; normal: Vector; face: Face };

export function faceNormal({ axis, side }: Face): Vector {
  const normal: Vector = [0, 0, 0];
  normal[axis] = side;
  return normal;
}

export function makeCube(): Sticker[] {
  return faces.flatMap((face) => {
    const { axis, letter } = face;
    const normal = faceNormal(face);

    return [-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => {
      const position: Vector = [...normal];
      position[(axis + 1) % 3] = a;
      position[(axis + 2) % 3] = b;
      return { id: `${letter}${a}${b}`, position, normal, face };
    }));
  });
}

// Rotate a vector by a right-handed quarter turn around a positive axis.
export function rotate(vector: Vector, axis: Axis, direction: Direction): Vector {
  const first = (axis + 1) % 3;
  const second = (axis + 2) % 3;
  const result: Vector = [...vector];
  result[first] = -direction * vector[second] || 0;
  result[second] = direction * vector[first] || 0;
  return result;
}

export function turnLayer(stickers: Sticker[], { axis, layer, direction }: LayerTurn): Sticker[] {
  return stickers.map((sticker) => sticker.position[axis] === layer ? {
    ...sticker,
    position: rotate(sticker.position, axis, direction),
    normal: rotate(sticker.normal, axis, direction),
  } : sticker);
}

export function turn(stickers: Sticker[], { axis, side }: Face, clockwise: boolean): Sticker[] {
  return turnLayer(stickers, { axis, layer: side, direction: clockwise ? -side as Direction : side });
}

export function isSolved(stickers: Sticker[]) {
  return faces.every(({ axis, side }) => {
    const sideStickers = stickers.filter(({ normal }) => normal[axis] === side);
    return sideStickers.length === 9 && sideStickers.every(({ face }) => face.letter === sideStickers[0].face.letter);
  });
}

export function scrambleCube() {
  let stickers = makeCube();
  let lastAxis: Axis | undefined;

  for (let move = 0; move < 24; move++) {
    const candidates = faces.filter(({ axis }) => axis !== lastAxis);
    const face = candidates[Math.floor(Math.random() * candidates.length)];
    stickers = turn(stickers, face, Math.random() < 0.5);
    lastAxis = face.axis;
  }

  return isSolved(stickers) ? turn(stickers, faces[0], true) : stickers;
}
