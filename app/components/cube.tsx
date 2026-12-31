'use client';

import { useEffect, useReducer, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { faceNormal, faces, isSolved, makeCube, scrambleCube, turnLayer, type Axis, type Direction, type Face, type LayerTurn, type Sticker, type Vector } from '../beyond/cube-state';
import { useReducedMotion } from '../hooks/use-reduced-motion';

type Orbit = { yaw: number; pitch: number };
const initialOrbit: Orbit = { yaw: -Math.PI / 4, pitch: Math.atan(1 / Math.sqrt(2)) };
const keyboardStep = Math.PI / 12;
const quarterTurnDuration = 190;
const axes: Axis[] = [0, 1, 2];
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

type TurnRequest = LayerTurn | 'undo';
type ActiveTurn = { move: LayerTurn; undo: boolean; startedAt: number };
type Puzzle = {
  stickers: Sticker[];
  history: LayerTurn[];
  queue: TurnRequest[];
  active: ActiveTurn | null;
  timer: { startedAt: number | null; stoppedAt: number | null } | null;
};
type PuzzleAction =
  | { type: 'reset'; stickers: Sticker[]; scrambled: boolean }
  | { type: 'request'; move: TurnRequest; now: number }
  | { type: 'finish'; active: ActiveTurn; now: number };

function freshPuzzle(stickers: Sticker[], scrambled: boolean): Puzzle {
  return {
    stickers, history: [], queue: [], active: null,
    timer: scrambled ? { startedAt: null, stoppedAt: null } : null,
  };
}

function startNextTurn(puzzle: Puzzle, now: number): Puzzle {
  const { queue, history, timer } = puzzle;
  const last = history.at(-1);
  const index = last ? 0 : queue.findIndex((request) => request !== 'undo');
  const request = queue[index];
  if (!request) return { ...puzzle, queue: [], active: null };

  const move = request === 'undo' && last ? { ...last, direction: -last.direction as Direction } : request;
  if (move === 'undo') return { ...puzzle, queue: [], active: null };
  return {
    ...puzzle,
    queue: queue.slice(index + 1),
    active: { move, undo: request === 'undo', startedAt: now },
    timer: timer?.startedAt === null ? { ...timer, startedAt: now } : timer,
  };
}

function updatePuzzle(puzzle: Puzzle, action: PuzzleAction): Puzzle {
  if (action.type === 'reset') return freshPuzzle(action.stickers, action.scrambled);
  if (action.type === 'request') {
    const queued = { ...puzzle, queue: [...puzzle.queue, action.move] };
    return puzzle.active ? queued : startNextTurn(queued, action.now);
  }
  if (puzzle.active !== action.active) return puzzle;

  const { history, timer } = puzzle;
  const { move, undo } = action.active;
  const stickers = turnLayer(puzzle.stickers, move);
  return startNextTurn({
    ...puzzle,
    stickers,
    history: undo ? history.slice(0, -1) : [...history, move],
    timer: timer?.stoppedAt === null && isSolved(stickers) ? { ...timer, stoppedAt: action.now } : timer,
  }, action.now);
}

function rotateByAngle(vector: Vector, axis: Axis, angle: number): Vector {
  const first = (axis + 1) % 3;
  const second = (axis + 2) % 3;
  const result: Vector = [...vector];
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  result[first] = cosine * vector[first] - sine * vector[second];
  result[second] = sine * vector[first] + cosine * vector[second];
  return result;
}

type View = ReturnType<typeof cameraRotation>;
type DragTurn = { axis: Axis; layer: LayerTurn['layer']; x: number; y: number };
type Drag = { id: number; x: number; y: number; turns: DragTurn[] | null; turned: boolean };

function dragTurns(sticker: Sticker, view: View): DragTurn[] {
  const point = sticker.position.map((value, axis) => value + 0.5 * sticker.normal[axis]) as Vector;
  return axes.filter((axis) => sticker.normal[axis] === 0).map((axis) => {
    const tangent: Vector = [0, 0, 0];
    tangent[(axis + 1) % 3] = -point[(axis + 2) % 3];
    tangent[(axis + 2) % 3] = point[(axis + 1) % 3];
    const [x, y] = view(tangent);
    const length = Math.hypot(x, y) || 1;
    return { axis, layer: sticker.position[axis] as LayerTurn['layer'], x: x / length, y: -y / length };
  });
}

function projectFace(face: Face, distance: number, view: View) {
  const [right, down] = faceReadingAxes[face.letter];
  const [rightX, rightY] = view(right);
  const [downX, downY] = view(down);
  const [normalX, normalY] = view(faceNormal(face));
  const scale = 45;
  return `matrix(${scale * rightX} ${-scale * rightY} ${scale * downX} ${-scale * downY} ${150 + distance * scale * normalX} ${133 - distance * scale * normalY})`;
}

function CubeSurfaces({ stickers, view, move, progress, showLabels }: {
  stickers: Sticker[]; view: View; move?: LayerTurn; progress: number; showLabels: boolean;
}) {
  const axis = move?.axis ?? 0;
  const layers = move
    ? [[-1, move.layer - 1], [move.layer, move.layer], [move.layer + 1, 1]].filter(([min, max]) => min <= max)
    : [[-1, 1]];
  const positiveAxis: Vector = [0, 0, 0];
  positiveAxis[axis] = 1;
  if (view(positiveAxis)[2] < 0) layers.reverse();

  return layers.map(([min, max]) => {
    const angle = move ? move.direction * Math.PI / 2 * progress : 0;
    const layerView = move && min === move.layer ? (vector: Vector) => view(rotateByAngle(vector, axis, angle)) : view;
    const layerStickers = stickers.filter(({ position }) => position[axis] >= min && position[axis] <= max);

    return (
      <g key={min}>
        {faces.map((face) => {
          if (layerView(faceNormal(face))[2] <= 1e-8) return null;
          const edge = face.side === 1 ? max : -min;
          if (face.axis === axis && edge < 1) {
            return (
              <g key={face.letter} transform={projectFace(face, edge + 0.5, layerView)}>
                <rect x={-1.5} y={-1.5} width={3} height={3} fill="#252532" />
              </g>
            );
          }

          const [right, down] = faceReadingAxes[face.letter];
          return (
            <g key={face.letter} data-face={face.letter} transform={projectFace(face, 1.5, layerView)}>
              {layerStickers.filter(({ normal }) => normal[face.axis] === face.side).map(({ id, position, face: origin }) => {
                const x = dot(position, right);
                const y = dot(position, down);
                return (
                  <g key={id} transform={`translate(${x} ${y})`}>
                    <rect x={-0.5} y={-0.5} width={1} height={1} fill="#252532" stroke="#252532" strokeWidth=".5" vectorEffect="non-scaling-stroke" />
                    <g data-sticker={id}>
                      <rect x={-0.451} y={-0.451} width={0.902} height={0.902} fill={origin.color} />
                      {showLabels && (
                        <text transform="scale(.025)" fill={origin.ink} textAnchor="middle" dominantBaseline="central">{origin.letter}</text>
                      )}
                    </g>
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>
    );
  });
}

export function Cube() {
  const [{ stickers, history, active, timer }, dispatch] = useReducer(updatePuzzle, undefined, () => freshPuzzle(makeCube(), false));
  const [animation, setAnimation] = useState<{ active: ActiveTurn; progress: number } | null>(null);
  const [clock, setClock] = useState(0);
  const [orbit, setOrbit] = useState(initialOrbit);
  const [dragging, setDragging] = useState(false);
  const [showLabels, setShowLabels] = useState(false);
  const reducedMotion = useReducedMotion();
  const targetOrbit = useRef(initialOrbit);
  const displayedOrbit = useRef(initialOrbit);
  const frame = useRef<number | null>(null);
  const pointer = useRef<Drag | null>(null);

  useEffect(() => {
    if (!active) return;
    if (reducedMotion) {
      dispatch({ type: 'finish', active, now: performance.now() });
      return;
    }

    let animationFrame = requestAnimationFrame(advanceTurn);
    function advanceTurn(now: number) {
      if (!active) return;
      const progress = Math.max(0, (now - active.startedAt) / quarterTurnDuration);
      if (progress >= 1) {
        dispatch({ type: 'finish', active, now });
      } else {
        setAnimation({ active, progress: progress * progress * (3 - 2 * progress) });
        animationFrame = requestAnimationFrame(advanceTurn);
      }
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [active, reducedMotion]);

  const timerRunning = timer?.startedAt != null && timer.stoppedAt === null;
  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => setClock(performance.now()), 100);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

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
    const tile = event.target instanceof Element ? event.target.closest('[data-sticker]') : null;
    const sticker = tile && !active ? stickers.find(({ id }) => id === tile.getAttribute('data-sticker')) : undefined;
    pointer.current = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      turns: tile ? (sticker ? dragTurns(sticker, view) : []) : null,
      turned: false,
    };
    setDragging(true);
  }

  function drag(event: PointerEvent<HTMLDivElement>) {
    const previous = pointer.current;
    if (previous?.id !== event.pointerId) return;
    const { clientX: x, clientY: y } = event;
    const dx = x - previous.x;
    const dy = y - previous.y;
    if (!previous.turns) {
      orbitBy(dx * 0.012, dy * 0.012);
      pointer.current = { ...previous, x, y };
      return;
    }

    if (previous.turned || Math.hypot(dx, dy) < 14) return;
    let best: { turn: DragTurn; alignment: number } | undefined;
    for (const turn of previous.turns) {
      const alignment = dx * turn.x + dy * turn.y;
      if (!best || Math.abs(alignment) > Math.abs(best.alignment)) best = { turn, alignment };
    }
    if (best) {
      previous.turned = true;
      const { axis, layer } = best.turn;
      requestTurn({ axis, layer, direction: best.alignment > 0 ? 1 : -1 });
    }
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
  const elapsed = timer?.startedAt != null ? Math.max(0, (timer.stoppedAt ?? clock) - timer.startedAt) : 0;
  const seconds = Math.floor(elapsed / 1000);
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}.${Math.floor(elapsed / 100) % 10}`;
  const moves = history.length;

  function requestTurn(move: TurnRequest) {
    dispatch({ type: 'request', move, now: performance.now() });
  }

  function resetPuzzle(scrambled: boolean) {
    pointer.current = null;
    setDragging(false);
    dispatch({ type: 'reset', stickers: scrambled ? scrambleCube() : makeCube(), scrambled });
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
          onPointerUp={(event) => {
            if (pointer.current?.turns) drag(event);
            endDrag(event);
          }}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          <svg viewBox="0 0 300 286" role="img" aria-label={`Cube showing ${visibleFaces.map(({ name }) => name.toLowerCase()).join(', ')}`}>
            <ellipse cx="150" cy="266" rx="72" ry="12" fill="#121827" opacity=".11" />
            <CubeSurfaces stickers={stickers} view={view} move={active?.move}
              progress={animation && animation.active === active ? animation.progress : 0} showLabels={showLabels} />
          </svg>
        </div>
        <figcaption>
          <div className="beyond-view-tools">
            <p id="beyond-orbit-help">Drag a sticker to turn its layer. Drag the background or use the arrow keys to orbit.</p>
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
        <p className="micro">Solve time <span style={{ fontVariantNumeric: 'tabular-nums' }}>{timer ? time : '—'}</span></p>
        <div className="beyond-turns" role="group" aria-label="Face turns">
          {faces.map((face) => (
            <div className="beyond-turn-row" key={face.letter}>
              <span className="beyond-turn-name">
                <i style={{ backgroundColor: face.color }} aria-hidden="true" />
                {face.name}
              </span>
              <button type="button" onClick={() => requestTurn({ axis: face.axis, layer: face.side, direction: -face.side as Direction })} aria-label={`Turn ${face.name.toLowerCase()} face clockwise`}>{face.letter}</button>
              <button type="button" onClick={() => requestTurn({ axis: face.axis, layer: face.side, direction: face.side })} aria-label={`Turn ${face.name.toLowerCase()} face counterclockwise`}>{face.letter}′</button>
            </div>
          ))}
        </div>
        <div className="beyond-cube-actions">
          <button type="button" onClick={() => resetPuzzle(true)}>Scramble</button>
          <button type="button" disabled={moves === 0 && !active} onClick={() => requestTurn('undo')}>Undo</button>
          <button type="button" onClick={() => resetPuzzle(false)}>Reset cube</button>
        </div>
      </div>
    </div>
  );
}
