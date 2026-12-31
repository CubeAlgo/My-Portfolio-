'use client';

import { useEffect, useRef, useState } from 'react';
import { ProjectDrawing } from './project-drawing';

const shapes = [
  { name: 'Circle', symbol: '●' },
  { name: 'Triangle', symbol: '▲' },
  { name: 'Square', symbol: '■' },
];

type Phase = 'ready' | 'waiting' | 'ringing' | 'practice' | 'complete';

export function AlarmDemo() {
  const [phase, setPhase] = useState<Phase>('ready');
  const [sequence, setSequence] = useState([0, 1, 2]);
  const [matched, setMatched] = useState(0);
  const [status, setStatus] = useState('Choose how to play.');
  const timer = useRef<number | undefined>(undefined);
  const sound = useRef<AudioContext | null>(null);
  const statusElement = useRef<HTMLParagraphElement>(null);

  useEffect(() => () => {
    window.clearTimeout(timer.current);
    const audio = sound.current;
    sound.current = null;
    if (audio) void audio.close();
  }, []);

  useEffect(() => {
    if (phase !== 'ready' && phase !== 'ringing') statusElement.current?.focus();
  }, [phase]);

  function newRound() {
    setSequence(Array.from({ length: 4 }, () => Math.floor(Math.random() * shapes.length)));
    setMatched(0);
  }

  function startPractice() {
    newRound();
    setStatus('Standalone game started.');
    setPhase('practice');
  }

  function startAlarm() {
    newRound();
    setStatus('Alarm set for five seconds.');
    setPhase('waiting');

    let audio: AudioContext | null = null;
    try {
      audio = new AudioContext();
      sound.current = audio;
      void audio.resume().catch(() => undefined);
    } catch {
      // The dismissal game remains playable if Web Audio is unavailable.
    }

    timer.current = window.setTimeout(() => {
      if (audio?.state === 'running') {
        const tone = audio.createOscillator();
        const pulse = audio.createOscillator();
        const pulseDepth = audio.createGain();
        const output = audio.createGain();
        tone.type = 'triangle';
        tone.frequency.value = 830;
        pulse.type = 'square';
        pulse.frequency.value = 2;
        output.gain.value = 0.09;
        pulseDepth.gain.value = 0.09;
        pulse.connect(pulseDepth).connect(output.gain);
        tone.connect(output).connect(audio.destination);
        tone.start();
        pulse.start();
        setStatus('Alarm ringing. Match the pattern to dismiss it.');
      } else {
        setStatus('Alarm triggered. Audio is unavailable. Match the pattern to dismiss it.');
      }
      setPhase('ringing');
    }, 5000);
  }

  function selectShape(index: number) {
    if (index !== sequence[matched]) {
      setMatched(0);
      setStatus('Try again. Start from the first shape.');
      return;
    }
    const next = matched + 1;
    setMatched(next);
    if (next < sequence.length) {
      setStatus(`${next} of ${sequence.length} shapes matched.`);
      return;
    }

    const audio = sound.current;
    sound.current = null;
    if (audio) void audio.close();
    setStatus(phase === 'ringing' ? 'Alarm dismissed. Pattern complete.' : 'Game complete.');
    setPhase('complete');
  }

  const playing = phase === 'ringing' || phase === 'practice';

  return (
    <section className="case-preview demo-panel alarm-panel" aria-labelledby="alarm-demo-title">
      <ProjectDrawing kind="alarm" />
      <div className="demo-body">
        <h3 id="alarm-demo-title">Try the alarm game</h3>
        <p>Start a five-second browser alarm or play on its own. The alarm plays a loud repeating tone in this tab.</p>
        <p className="demo-status" ref={statusElement} tabIndex={-1} role="status">{status}</p>
        {playing && (
          <>
            <p>Choose the shapes in order:</p>
            <ol className="alarm-pattern" aria-label="Pattern to match">
              {sequence.map((shape, index) => (
                <li key={index} data-matched={index < matched}>
                  <span aria-hidden="true">{shapes[shape].symbol}</span>
                  <span className="demo-sr-only">{shapes[shape].name}{index < matched ? ', matched' : ''}</span>
                </li>
              ))}
            </ol>
            <div className="demo-actions">
              {shapes.map(({ name, symbol }, index) => (
                <button key={name} type="button" onClick={() => selectShape(index)}><span aria-hidden="true">{symbol} </span>{name}</button>
              ))}
            </div>
          </>
        )}
        {(phase === 'ready' || phase === 'complete') && (
          <div className="demo-actions">
            <button type="button" onClick={startAlarm}>Start demo alarm</button>
            <button type="button" onClick={startPractice}>Play standalone game</button>
          </div>
        )}
      </div>
    </section>
  );
}
