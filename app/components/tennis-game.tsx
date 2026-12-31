'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import styles from './tennis-game.module.css';

const leftBound = 12;
const rightBound = 388;
const playerLine = 398;
const opponentLine = 62;
const paddleHalf = 29;
const ballRadius = 6;
const bestScoreKey = 'portfolio-tennis-best';
const startFrame = { x: 200, y: playerLine - ballRadius, paddle: 200, opponent: 200, vx: 0, vy: 0, score: 0 };
type Frame = typeof startFrame;
type Phase = 'ready' | 'playing' | 'missed' | 'opponent-missed' | 'paused';
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const clampPaddle = (x: number) => clamp(x, paddleHalf + 7, 393 - paddleHalf);
const directions: Record<string, number> = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 };

function reflectX(x: number) {
  if (x < leftBound) return 2 * leftBound - x;
  if (x > rightBound) return 2 * rightBound - x;
  return x;
}

function advanceRally(current: Frame, paddle: number, dt: number): Frame {
  const { x, y, vx, vy, score, opponent } = current;
  const offset = score % 2 === 0 ? 17 : -17;
  const target = vy < 0 ? clampPaddle(x + offset) : 200;
  const opponentSpeed = vy < 0 ? 210 : 120;
  const ballX = x + vx * dt;
  const reflectedX = reflectX(ballX);
  const next = {
    x: reflectedX, y: y + vy * dt, vy, score, paddle,
    vx: ballX === reflectedX ? vx : -vx,
    opponent: opponent + clamp(target - opponent, -opponentSpeed * dt, opponentSpeed * dt),
  };

  const line = vy < 0 ? opponentLine : playerLine - ballRadius;
  const crossed = vy < 0 ? y > line && next.y <= line : y < line && next.y >= line;
  if (!crossed) return next;

  const fraction = (line - y) / (vy * dt);
  const contactX = reflectX(x + vx * dt * fraction);
  const [before, after] = vy < 0 ? [opponent, next.opponent] : [current.paddle, paddle];
  const hit = contactX - (before + (after - before) * fraction);
  if (Math.abs(hit) > paddleHalf + ballRadius) return next;

  const angle = clamp(hit / paddleHalf, -1, 1) * Math.PI / 3;
  const speed = vy < 0 ? Math.min(230 + score * 15, 390) : Math.min(245 + score * 15, 400);
  const horizontal = Math.sin(angle) * speed;
  const vertical = Math.sign(-vy) * Math.cos(angle) * speed;
  const remaining = dt * (1 - fraction);
  const returnX = contactX + horizontal * remaining;
  const reflectedReturnX = reflectX(returnX);
  return {
    ...next,
    x: reflectedReturnX,
    y: line + vertical * remaining,
    vx: returnX === reflectedReturnX ? horizontal : -horizontal,
    vy: vertical,
    score: vy > 0 ? score + 1 : score,
  };
}

export function TennisGame() {
  const game = useRef<HTMLDivElement>(null);
  const frame = useRef<Frame>({ ...startFrame });
  const held = useRef(new Map<string | number, number>());
  const [moving, setMoving] = useState(false);
  const [view, setView] = useState(frame.current);
  const [phase, setPhase] = useState<Phase>('ready');
  const best = useRef(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem(bestScoreKey));
      if (Number.isSafeInteger(saved) && saved > 0) {
        best.current = saved;
        setBestScore(saved);
      }
    } catch {
      // The game still works when storage is disabled.
    }
  }, []);

  useEffect(() => {
    function pause() {
      held.current.clear();
      setMoving(false);
      setPhase((current) => current === 'playing' ? 'paused' : current);
    }
    function pauseWhenHidden() {
      if (document.hidden) pause();
    }
    window.addEventListener('blur', pause);
    document.addEventListener('visibilitychange', pauseWhenHidden);
    return () => {
      window.removeEventListener('blur', pause);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, []);

  const animating = phase === 'playing' || (moving && phase !== 'paused');
  useEffect(() => {
    if (!animating) return;

    let animation = requestAnimationFrame(tick);
    let previous: number | undefined;
    function tick(time: number) {
      const dt = Math.min((time - (previous ?? time)) / 1000, 0.04);
      previous = time;
      const current = frame.current;
      const direction = Math.sign(Array.from(held.current.values()).reduce((sum, value) => sum + value, 0));
      const paddle = clampPaddle(current.paddle + direction * 255 * dt);
      const next = phase === 'playing' ? advanceRally(current, paddle, dt) : { ...current, paddle };
      frame.current = next;
      setView(next);

      if (next.score > best.current) {
        best.current = next.score;
        setBestScore(next.score);
        try {
          window.localStorage.setItem(bestScoreKey, String(next.score));
        } catch {
          // Keep the session best available when storage is disabled.
        }
      }

      if (phase === 'playing' && (next.y > 435 || next.y < 5)) {
        held.current.clear();
        setMoving(false);
        setPhase(next.y > 435 ? 'missed' : 'opponent-missed');
        return;
      }
      animation = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(animation);
  }, [animating, phase]);

  function clearInput() {
    held.current.clear();
    setMoving(false);
  }

  function start() {
    clearInput();
    if (phase !== 'paused') {
      const { paddle } = frame.current;
      const next = { ...startFrame, x: paddle, paddle, vx: (200 - paddle) * 0.25, vy: -235 };
      frame.current = next;
      setView(next);
    }
    setPhase('playing');
    game.current?.focus({ preventScroll: true });
  }

  function restart() {
    clearInput();
    frame.current = { ...startFrame };
    setView(frame.current);
    setPhase('ready');
    game.current?.focus({ preventScroll: true });
  }

  function hold(input: string | number, direction: number) {
    held.current.set(input, direction);
    setMoving(true);
  }

  function release(input: string | number) {
    held.current.delete(input);
    setMoving(held.current.size > 0);
  }

  function nudge(direction: number) {
    if (phase === 'paused') return;
    const next = { ...frame.current, paddle: clampPaddle(frame.current.paddle + direction * 14) };
    frame.current = next;
    setView(next);
  }

  function keyboard(event: KeyboardEvent, pressed: boolean) {
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (Object.hasOwn(directions, key)) {
      if (!pressed) {
        release(key);
      } else if (!event.altKey && !event.ctrlKey && !event.metaKey && phase !== 'paused') {
        event.preventDefault();
        if (!event.repeat) nudge(directions[key]);
        hold(key, directions[key]);
      }
      return;
    }

    const serveKey = key === 's' || (event.target === event.currentTarget && (key === ' ' || key === 'Enter'));
    if (pressed && serveKey && !event.altKey && !event.ctrlKey && !event.metaKey) {
      event.preventDefault();
      if (!event.repeat && phase !== 'playing') start();
    }
  }

  function press(event: PointerEvent<HTMLButtonElement>, direction: number) {
    if (event.button !== 0 || phase === 'paused') return;
    event.currentTarget.setPointerCapture(event.pointerId);
    nudge(direction);
    hold(event.pointerId, direction);
  }

  function movementButton(direction: number) {
    const input = direction < 0 ? 'move-left' : 'move-right';
    return (
      <button type="button" className={styles.direction} aria-label={direction < 0 ? 'Move left' : 'Move right'}
        aria-disabled={phase === 'paused'}
        onPointerDown={(event) => press(event, direction)}
        onPointerUp={(event) => release(event.pointerId)}
        onPointerCancel={(event) => release(event.pointerId)}
        onLostPointerCapture={(event) => release(event.pointerId)}
        onKeyDown={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          if (phase !== 'paused') {
            if (!event.repeat) nudge(direction);
            hold(input, direction);
          }
        }}
        onKeyUp={(event) => {
          if (event.key !== ' ' && event.key !== 'Enter') return;
          event.preventDefault();
          release(input);
        }}
        onBlur={() => release(input)}
        onClick={(event) => { if (event.detail === 0) nudge(direction); }}>
        {direction < 0 ? '←' : '→'}
      </button>
    );
  }

  const canServe = phase !== 'playing' && phase !== 'paused';
  const status = phase === 'missed' ? ' · You missed' : phase === 'opponent-missed' ? ' · Opponent missed' : phase === 'paused' ? ' · Paused' : '';

  return (
    <div className="tennis-game" ref={game} tabIndex={0} role="group" aria-label="Tennis rally game" data-scroll-interactive
      aria-describedby="tennis-help" onKeyDown={(event) => keyboard(event, true)} onKeyUp={(event) => keyboard(event, false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          clearInput();
          setPhase((current) => current === 'playing' ? 'paused' : current);
        }
      }}>
      <p id="tennis-help">Press S or Space, tap the court, or use Serve. Move with ← and →, A and D, or the on-screen arrows. Hit with the edge of your racket for a sharper angle.</p>
      <p className="rally-score micro" role="status">Returns: {view.score} · Best: {bestScore}{status}</p>
      <svg viewBox="0 0 400 440" className={`game-court ${styles.court}`} aria-hidden="true"
        onPointerUp={(event) => {
          if (canServe && event.pointerType === 'touch') start();
        }}>
        <rect width="400" height="440" fill="var(--court)" />
        <path d="M42 54H358V398H42ZM76 54V398M324 54V398M76 135H324M76 315H324M200 135V315" fill="none" stroke="var(--court-line)" strokeWidth="2" />
        <path d="M22 225H378" stroke="var(--field-shadow)" strokeWidth="8"/><path d="M22 222H378" stroke="var(--court-line)" strokeWidth="2" />
        <rect data-opponent x={view.opponent - paddleHalf} y="48" width={paddleHalf * 2} height="8" rx="4" fill="var(--deep-warm)" />
        <rect data-paddle x={view.paddle - paddleHalf} y={playerLine} width={paddleHalf * 2} height="8" rx="4" fill="var(--court-line)" />
        <circle data-ball cx={canServe ? view.paddle : view.x} cy={canServe ? playerLine - ballRadius : view.y} r={ballRadius} fill="var(--court-ball)" />
      </svg>
      <div className={`game-controls micro ${styles.controls}`}>
        {movementButton(-1)}
        <button type="button" className={styles.action} onClick={phase === 'playing' ? restart : start}>
          {phase === 'playing' ? 'Restart' : phase === 'paused' ? 'Resume' : 'Serve'}
        </button>
        {movementButton(1)}
        {phase === 'paused' && <button type="button" className={styles.action} onClick={restart}>Restart</button>}
      </div>
    </div>
  );
}
