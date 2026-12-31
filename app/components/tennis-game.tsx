'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';

const leftBound = 12;
const rightBound = 388;
const returnLine = 398;
const paddleHalf = 29;
const startFrame = { x: 200, y: 112, paddle: 200, vx: 0, vy: 208, score: 0 };
type Frame = typeof startFrame;
type Phase = 'ready' | 'playing' | 'missed' | 'paused';
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const directions: Record<string, number> = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 };

export function TennisGame() {
  const game = useRef<HTMLDivElement>(null);
  const frame = useRef<Frame>({ ...startFrame });
  const held = useRef(new Map<string | number, number>());
  const [view, setView] = useState(frame.current);
  const [phase, setPhase] = useState<Phase>('ready');

  useEffect(() => {
    if (phase !== 'playing') return;
    let animation = 0;
    let previous: number | undefined;
    function tick(time: number) {
      const dt = Math.min((time - (previous ?? time)) / 1000, .04);
      previous = time;
      const { x, y, vx, vy, score, paddle } = frame.current;
      const direction = Math.sign(Array.from(held.current.values()).reduce((sum, value) => sum + value, 0));
      const next = {
        x: x + vx * dt, y: y + vy * dt, vx, vy, score,
        paddle: clamp(paddle + direction * 255 * dt, paddleHalf + 7, 393 - paddleHalf),
      };

      if (next.x < leftBound || next.x > rightBound) {
        next.x = clamp(next.x, leftBound, rightBound);
        next.vx = -vx;
      }
      if (vy < 0 && next.y < 60) {
        next.y = 60;
        next.vy = Math.min(208 + score * 15, 390);
        next.vx = score % 2 === 0 ? -85 : 85;
      }
      if (vy > 0 && next.y >= returnLine && y < returnLine && Math.abs(next.x - next.paddle) <= paddleHalf + 6) {
        next.y = returnLine;
        next.vy = -Math.min(220 + score * 15, 400);
        next.vx = (next.x - next.paddle) * 4;
        next.score += 1;
      }
      frame.current = next;
      setView(next);
      if (next.y > 435) {
        held.current.clear();
        setPhase('missed');
        return;
      }
      animation = requestAnimationFrame(tick);
    }
    function pauseWhenHidden() {
      if (document.hidden) {
        held.current.clear();
        setPhase('paused');
      }
    }
    document.addEventListener('visibilitychange', pauseWhenHidden);
    animation = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(animation);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, [phase]);

  function start(reset: boolean) {
    held.current.clear();
    if (reset) {
      frame.current = { ...startFrame };
      setView(frame.current);
    }
    setPhase('playing');
    game.current?.focus({ preventScroll: true });
  }
  function keyboard(event: KeyboardEvent, pressed: boolean) {
    const key = event.key.toLowerCase().length === 1 ? event.key.toLowerCase() : event.key;
    if (phase !== 'playing' || !(key in directions)) return;
    event.preventDefault();
    if (pressed) held.current.set(key, directions[key]);
    else held.current.delete(key);
  }
  function press(event: PointerEvent<HTMLButtonElement>, direction: number) {
    if (phase !== 'playing') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    held.current.set(event.pointerId, direction);
  }

  function release(event: PointerEvent<HTMLButtonElement>) {
    held.current.delete(event.pointerId);
  }

  function nudge(direction: number) {
    const next = {
      ...frame.current,
      paddle: clamp(frame.current.paddle + direction * 14, paddleHalf + 7, 393 - paddleHalf),
    };
    frame.current = next;
    setView(next);
  }

  function movementButton(direction: number) {
    const hold = direction < 0 ? 'move-left' : 'move-right';

    return (
      <button type="button" aria-label={direction < 0 ? 'Move left' : 'Move right'} disabled={phase !== 'playing'}
        onPointerDown={(event) => press(event, direction)}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onKeyDown={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          if (!event.repeat) nudge(direction);
          held.current.set(hold, direction);
        }}
        onKeyUp={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          held.current.delete(hold);
        }}
        onBlur={() => held.current.delete(hold)}
        onClick={(event) => { if (event.detail === 0) nudge(direction); }}>
        {direction < 0 ? '←' : '→'}
      </button>
    );
  }

  return (
    <div className="tennis-game" ref={game} tabIndex={0} role="group" aria-label="Tennis rally game" data-scroll-interactive
      aria-describedby="tennis-help" onKeyDown={(event) => keyboard(event, true)} onKeyUp={(event) => keyboard(event, false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          held.current.clear();
          setPhase((current) => current === 'playing' ? 'paused' : current);
        }
      }}>
      <p id="tennis-help">Use ← and →, A and D, or hold the on-screen arrows. Get behind the ball to return it.</p>
      <p className="rally-score micro" role="status">Returns: {view.score} {phase === 'missed' ? ' · Rally over' : phase === 'paused' ? ' · Paused' : ''}</p>
      <svg viewBox="0 0 400 440" className="game-court" aria-hidden="true">
        <rect width="400" height="440" fill="#466f68" />
        <path d="M42 54H358V398H42ZM76 54V398M324 54V398M76 135H324M76 315H324M200 135V315" fill="none" stroke="#e6ebd6" strokeWidth="2" />
        <path d="M22 225H378" stroke="#243d42" strokeWidth="8"/><path d="M22 222H378" stroke="#e6ebd6" strokeWidth="2" />
        <path d="M174 55h52" stroke="#dad8b9" strokeWidth="6" strokeLinecap="round" />
        <rect data-paddle x={view.paddle - paddleHalf} y="398" width={paddleHalf * 2} height="8" rx="4" fill="#fff5df" />
        <circle data-ball cx={view.x} cy={view.y} r="6" fill="#e7f477" />
      </svg>
      <div className="game-controls micro">
        {movementButton(-1)}
        {phase === 'ready' ? <button type="button" onClick={() => start(true)}>Start rally</button> : (
          <>
            {phase === 'paused' && <button type="button" onClick={() => start(false)}>Resume</button>}
            <button type="button" onClick={() => start(true)}>Restart</button>
          </>
        )}
        {movementButton(1)}
      </div>
    </div>
  );
}
