'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { faceNormal, faces, isSolved, makeCube, scrambleCube, turn, type Face, type Sticker, type Vector } from '../beyond/cube-state';
import { useReducedMotion } from '../hooks/use-reduced-motion';

type Orbit = { yaw: number; pitch: number };
const initialOrbit: Orbit = { yaw: -Math.PI / 4, pitch: Math.atan(1 / Math.sqrt(2)) };
const keyboardStep = Math.PI / 12;
const arrowMoves: Record<string, Orbit> = {
  ArrowLeft: { yaw: -keyboardStep, pitch: 0 },
  ArrowRight: { yaw: keyboardStep, pitch: 0 },
  ArrowUp: { yaw: 0, pitch: -keyboardStep },
  ArrowDown: { yaw: 0, pitch: keyboardStep },
};

function cameraRotation({ yaw, pitch }: Orbit) {
  const cosYaw = Math.cos(yaw), sinYaw = Math.sin(yaw);
  const cosPitch = Math.cos(pitch), sinPitch = Math.sin(pitch);

  return ([x, y, z]: Vector): Vector => {
    const depth = -sinYaw * x + cosYaw * z;
    return [cosYaw * x + sinYaw * z, cosPitch * y - sinPitch * depth, sinPitch * y + cosPitch * depth];
  };
}

function dot([x, y, z]: Vector, [a, b, c]: Vector) {
  return x * a + y * b + z * c;
}

function nearestAngle(angle: number, reference: number) {
  const revolution = 2 * Math.PI;
  return angle + revolution * Math.round((reference - angle) / revolution);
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
  for (const { normal, position, face: origin } of stickers) {
    if (normal[face.axis] !== face.side) continue;
    const column = 1 + dot(position, right);
    const row = 1 + dot(position, down);
    rows[row][column] = origin.name;
  }
  return rows.map((row) => row.join(', ')).join(' / ');
}

export function Cube() {
  const [{ stickers, moves }, setPuzzle] = useState(() => ({ stickers: makeCube(), moves: 0 }));
  const [orbit, setOrbit] = useState(initialOrbit);
  const [dragging, setDragging] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const reducedMotion = useReducedMotion();
  const targetOrbit = useRef(initialOrbit);
  const displayedOrbit = useRef(initialOrbit);
  const frame = useRef<number | null>(null);
  const pointer = useRef<{ id: number; x: number; y: number } | null>(null);

  useEffect(() => {
    if (reducedMotion && displayedOrbit.current !== targetOrbit.current) {
      displayedOrbit.current = targetOrbit.current;
      setOrbit(displayedOrbit.current);
    }

    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
    };
  }, [reducedMotion]);

  function aim(next: Orbit) {
    targetOrbit.current = next;
    if (reducedMotion) {
      displayedOrbit.current = next;
      setOrbit(next);
      return;
    }
    if (frame.current !== null) return;

    let previousTime = performance.now();
    function advance(time: number) {
      const current = displayedOrbit.current;
      const target = targetOrbit.current;
      const yawDelta = target.yaw - current.yaw;
      const pitchDelta = target.pitch - current.pitch;
      const settled = Math.hypot(yawDelta, pitchDelta) < 0.001;
      const amount = 1 - Math.exp(-Math.max(0, time - previousTime) / 50);
      previousTime = time;
      displayedOrbit.current = settled ? target : {
        yaw: current.yaw + yawDelta * amount,
        pitch: current.pitch + pitchDelta * amount,
      };
      setOrbit(displayedOrbit.current);
      frame.current = settled ? null : requestAnimationFrame(advance);
    }
    frame.current = requestAnimationFrame(advance);
  }

  function orbitBy(yaw: number, pitch: number) {
    const target = targetOrbit.current;
    aim({ yaw: target.yaw + yaw, pitch: target.pitch + pitch });
  }

  function resetView() {
    const current = displayedOrbit.current;
    aim({
      yaw: nearestAngle(initialOrbit.yaw, current.yaw),
      pitch: nearestAngle(initialOrbit.pitch, current.pitch),
    });
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || pointer.current !== null) return;
    event.currentTarget.focus({ preventScroll: true });
    event.currentTarget.setPointerCapture(event.pointerId);
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    setDragging(true);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const previous = pointer.current;
    if (previous?.id !== event.pointerId) return;
    const { clientX: x, clientY: y } = event;
    orbitBy((x - previous.x) * 0.012, (y - previous.y) * 0.012);
    pointer.current = { id: event.pointerId, x, y };
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (pointer.current?.id !== event.pointerId) return;
    pointer.current = null;
    setDragging(false);
  }

  function handleOrbitKeys(event: KeyboardEvent<HTMLDivElement>) {
    const move = Object.hasOwn(arrowMoves, event.key) ? arrowMoves[event.key] : undefined;
    if (!move || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    orbitBy(move.yaw, move.pitch);
  }

  const view = cameraRotation(orbit);
  const visibleFaces = faces.filter((face) => view(faceNormal(face))[2] > 1e-8);

  function play(face: Face, clockwise: boolean) {
    setPuzzle((current) => ({ stickers: turn(current.stickers, face, clockwise), moves: current.moves + 1 }));
  }

  return (
    <div className="beyond-cube">
      <figure className="beyond-cube-figure">
        <div
          className="beyond-cube-stage"
          role="group"
          aria-label="Cube view"
          aria-describedby="beyond-orbit-help"
          tabIndex={0}
          data-scroll-interactive
          data-dragging={dragging}
          onKeyDown={handleOrbitKeys}
          onPointerDown={startDrag}
          onPointerMove={drag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <svg viewBox="0 0 300 286" role="img" aria-label={`Cube showing ${visibleFaces.map(({ name }) => name.toLowerCase()).join(', ')}`}>
            <ellipse cx="150" cy="266" rx="72" ry="12" fill="#121827" opacity=".11" />
            {visibleFaces.map((face) => {
              const [right, down] = faceReadingAxes[face.letter];
              const [rightX, rightY] = view(right);
              const [downX, downY] = view(down);
              const [normalX, normalY] = view(faceNormal(face));
              const scale = 45;
              // Project the face's local basis and origin. This maps every point on
              // the face, including its vertices and stickers, into the same view.
              const transform = `matrix(${scale * rightX} ${-scale * rightY} ${scale * downX} ${-scale * downY} ${150 + 1.5 * scale * normalX} ${133 - 1.5 * scale * normalY})`;

              return (
                <g key={face.letter} data-face={face.letter} transform={transform}>
                  <rect x={-1.5} y={-1.5} width={3} height={3} fill="#252532" stroke="#252532" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                  {stickers.filter(({ normal }) => normal[face.axis] === face.side).map(({ id, position, face: origin }) => {
                    const x = dot(position, right);
                    const y = dot(position, down);
                    return (
                      <g key={id} data-sticker={id}>
                        <rect x={x - 0.451} y={y - 0.451} width={0.902} height={0.902} fill={origin.color} />
                        {showLabels && (
                          <text transform={`translate(${x} ${y}) scale(.025)`} fill={origin.ink} textAnchor="middle" dominantBaseline="central">{origin.letter}</text>
                        )}
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>
        <figcaption>
          <div className="beyond-view-tools">
            <p id="beyond-orbit-help">Drag or focus the cube and use the arrow keys to orbit.</p>
            <button type="button" onClick={resetView}>Reset view</button>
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
          <button type="button" onClick={() => setPuzzle({ stickers: makeCube(), moves: 0 })}>Reset cube</button>
        </div>
      </div>
    </div>
  );
}
