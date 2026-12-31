'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useReducedMotion } from '../hooks/use-reduced-motion';
import { foldAnnotation, foldNotes } from '../content';
import { FoldDrawing, planeNames } from './fold-drawing';
import { Icon } from './ui-icon';

function limit(angle: number) {
  return Math.max(-35, Math.min(35, angle));
}

export function Artwork() {
  const rotationHint = useId();
  const [wireframe, setWireframe] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);
  const gesture = useRef<{ id: number; x: number; y: number; fromX: number; fromY: number } | null>(null);
  const suppressClick = useRef(false);
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const tiltX = useSpring(x, { stiffness: 260, damping: 32 });
  const tiltY = useSpring(y, { stiffness: 260, damping: 32 });

  function begin(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, fromX: x.get(), fromY: y.get() };
  }

  function rotate(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (!suppressClick.current && Math.hypot(dx, dy) < 6) return;
    if (!suppressClick.current) {
      suppressClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setDragging(true);
    }
    x.set(limit(start.fromX - dy * .23));
    y.set(limit(start.fromY + dx * .23));
  }

  function finish(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    setDragging(false);
  }

  function rotateWithKeyboard(event: KeyboardEvent<HTMLDivElement>) {
    const horizontal = event.key === 'ArrowLeft' ? -8 : event.key === 'ArrowRight' ? 8 : 0;
    const vertical = event.key === 'ArrowUp' ? -8 : event.key === 'ArrowDown' ? 8 : 0;
    if (!horizontal && !vertical) return;
    event.preventDefault();
    x.set(limit(x.get() + vertical));
    y.set(limit(y.get() + horizontal));
  }

  function reset() {
    x.set(0);
    y.set(0);
    setActive(null);
  }

  return (
    <figure className="specimen entrance" data-wire={wireframe}>
      <div
        className="art-stage"
        data-dragging={dragging}
        onKeyDown={rotateWithKeyboard}
        onPointerDown={begin}
        onPointerMove={rotate}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
        onPointerLeave={(event) => { if (!suppressClick.current) finish(event); }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail > 0) {
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <motion.div style={{ rotateX: reduced ? x : tiltX, rotateY: reduced ? y : tiltY, transformPerspective: 650 }}>
          <div className="art-idle">
            <FoldDrawing describedBy={rotationHint} controls={{ active, hovered, hover: setHovered, select: (plane) => setActive(active === plane ? null : plane) }} />
          </div>
        </motion.div>
      </div>
      <figcaption className="figure-caption">
        <p className="micro">Fig. 01 — A study in folded geometry</p>
        <p>{foldAnnotation}</p>
      </figcaption>
      <div className="art-controls micro">
        <span id={rotationHint}>Drag or use arrow keys to rotate</span>
        <button type="button" className="wire-toggle" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}>
          <Icon name="layers" /> Construction view
        </button>
        <button type="button" className="wire-toggle" onClick={reset}>Reset view</button>
      </div>
      <div className="plane-note" aria-live="polite">
        {active === null ? null : <p><strong>{planeNames[active]}.</strong> {foldNotes[active]}</p>}
      </div>
    </figure>
  );
}
