'use client';

import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { useId, useRef, useState, useSyncExternalStore, type PointerEvent } from 'react';
import { foldAnnotation } from '../content';
import { FoldDrawing } from './fold-drawing';
import { Icon } from './ui-icon';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotionPreference(update: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener('change', update);
  return () => preference.removeEventListener('change', update);
}

function readMotionPreference() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export function Artwork() {
  const [wireframe, setWireframe] = useState(false);
  const [annotated, setAnnotated] = useState(false);
  const annotationId = useId();
  const figure = useRef<HTMLElement>(null);
  const reduceMotion = useSyncExternalStore(subscribeToMotionPreference, readMotionPreference, () => true);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(pointerX, { stiffness: 140, damping: 22 });
  const rotateX = useSpring(pointerY, { stiffness: 140, damping: 22 });
  const { scrollYProgress } = useScroll({ target: figure, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 34]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * -10);
  }

  return (
    <figure className="specimen entrance" data-wire={wireframe} ref={figure} aria-label="Folded ivory, cobalt and burgundy planes">
      <div
        className="art-stage"
        onPointerMove={tilt}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
      >
        <motion.div style={reduceMotion ? undefined : { rotateX, rotateY, rotate, scale, y, transformPerspective: 950 }}>
          <FoldDrawing />
        </motion.div>
        <span className="art-hover-note micro" aria-hidden="true">Intersecting planes</span>
      </div>
      <figcaption className="micro">
        <button
          type="button"
          className="annotation-toggle"
          aria-expanded={annotated}
          aria-controls={annotationId}
          onClick={() => setAnnotated(!annotated)}
        >
          Fig. 01 · Folded planes <Icon name={annotated ? 'minus' : 'plus'} />
        </button>
        <button type="button" className="wire-toggle" aria-pressed={wireframe} onClick={() => setWireframe(!wireframe)}>
          <Icon name="layers" />
          <span>{wireframe ? 'Solid view' : 'Wireframe'}</span>
        </button>
      </figcaption>
      <p className="art-annotation" id={annotationId} hidden={!annotated}>{foldAnnotation}</p>
    </figure>
  );
}
