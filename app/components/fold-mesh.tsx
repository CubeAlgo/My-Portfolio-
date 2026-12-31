'use client';

import { useAnimationFrame, useInView, type MotionValue } from 'motion/react';
import { useRef, useState } from 'react';

// Shared vertices keep the creases joined as the two folded sheets rotate.
const vertices = [
  [72,282,12], [306,38,12], [257,209,94], [115,358,12],
  [402,105,-43], [484,162,20], [380,280,-38], [272,314,60],
  [218,374,-39], [333,356,-77], [154,249,102], [337,188,112],
  [433,208,120], [242,281,165], [366,276,95], [275,326,105],
];
const planes = [
  { vertices: [0,1,2,3], color: 'var(--fold-light)', name: 'Ivory blade', note: 'The longest face carries the diagonal from base to tip.' },
  { vertices: [1,4,2], color: 'var(--fold-mid)', name: 'Slate return', note: 'The narrow face folds back from the highest edge.' },
  { vertices: [2,4,5,6,7], color: 'var(--fold-blue)', name: 'Cobalt wing', note: 'The broad blue face tilts away from the ivory blade.' },
  { vertices: [3,2,7,8], color: 'var(--fold-mid)', name: 'Ivory underside', note: 'This turn leads down from the shared central crease.' },
  { vertices: [7,6,9,8], color: 'var(--fold-shadow)', name: 'Navy base', note: 'The darkest blue face closes the lower edge.' },
  { vertices: [10,11,12,13], color: 'var(--fold-rose)', name: 'Burgundy ridge', note: 'This face crosses the main sculpture on a separate sheet.' },
  { vertices: [13,12,14,15], color: 'var(--secondary)', name: 'Burgundy return', note: 'The underside turns back from the raised burgundy ridge.' },
];

function project(pitch: number, yaw: number) {
  const rad = Math.PI / 180;
  const cosX = Math.cos(pitch * rad);
  const sinX = Math.sin(pitch * rad);
  const cosY = Math.cos(yaw * rad);
  const sinY = Math.sin(yaw * rad);
  const points = vertices.map(([x, y, z]) => {
    // Unproject the original drawing so the resting silhouette is preserved.
    const localX = (x - 265) * (1 - z / 900);
    const localY = (y - 203) * (1 - z / 900);
    const nextX = localX * cosY + z * sinY;
    const depth = z * cosY - localX * sinY;
    const nextY = localY * cosX - depth * sinX;
    const nextZ = localY * sinX + depth * cosX;
    const perspective = 900 / (900 - nextZ);
    return { x: 265 + nextX * perspective, y: 203 + nextY * perspective, depth: nextZ };
  });
  return planes.map(({ vertices }, index) => {
    const corners = vertices.map((vertex) => points[vertex]);
    return {
      index,
      outline: corners.map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' '),
      depth: corners.reduce((sum, corner) => sum + corner.depth, 0) / corners.length,
    };
  }).sort((a, b) => a.depth - b.depth);
}

export function FoldMesh({ pitch, yaw, idle, active, select, hint }: {
  pitch: MotionValue<number>; yaw: MotionValue<number>; idle: boolean;
  active: number | null; select: (plane: number) => void; hint: string;
}) {
  const [faces, setFaces] = useState(() => project(0, 0));
  const drawing = useRef<SVGSVGElement>(null);
  const visible = useInView(drawing);
  const last = useRef({ x: 0, y: 0 });
  useAnimationFrame((time) => {
    if (!visible || document.visibilityState === 'hidden') return;
    const x = pitch.get() + (idle ? Math.sin(time / 2700) * 2 : 0);
    const y = yaw.get() + (idle ? Math.sin(time / 3100) * 3 : 0);
    if (Math.abs(x - last.current.x) + Math.abs(y - last.current.y) < .05) return;
    last.current = { x, y };
    setFaces(project(x, y));
  });

  return (
    <svg ref={drawing} className="fold-drawing fold-mesh" viewBox="0 0 530 406" role="group" aria-label="Folded sculpture planes" aria-describedby={hint}>
      <g className="mesh-guide" aria-hidden="true" fill="none" stroke="currentColor" strokeDasharray="4 5">
        <path d="M265 22v362M62 203h406" />
        <circle cx="265" cy="203" r="152" />
      </g>
      {faces.map(({ index, outline }) => (
        <polygon key={index} points={outline} fill={planes[index].color} strokeLinejoin="round"
          className="fold-face mesh-face" role="button" tabIndex={0} aria-label={planes[index].name}
          aria-pressed={active === index} data-highlight={active === index}
          onClick={() => select(index)} onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              select(index);
            }
          }}
        />
      ))}
    </svg>
  );
}

export function FoldPlaneNote({ index }: { index: number }) {
  const { name, note } = planes[index];
  return <p><strong>{name}.</strong> {note}</p>;
}
