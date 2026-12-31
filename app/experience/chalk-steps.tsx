'use client';

import { useId, useState } from 'react';

const steps = [
  <>
    Relative to the water, let <var>a</var> be Sherry’s eastward speed and <var>b</var> be the magnitude of Melanie’s westward speed, in metres per minute. Let <var>v</var> be their shared northward speed. The current runs east, so it leaves their northward components unchanged. Both cover 264 metres north in the same time.
  </>,
  <>
    The meeting point is directly north of the midpoint between their starts, so they cover equal horizontal distances in the same time. The river adds 14 to Sherry’s eastward speed and subtracts 14 from Melanie’s westward speed.
    <span className="chalk-equation"><var>a</var> + 14 = <var>b</var> − 14, so <var>b</var> = <var>a</var> + 28.</span>
  </>,
  <>
    Use the given water-relative speeds as the hypotenuses of the velocity triangles.
    <span className="chalk-equation"><var>a</var>² + <var>v</var>² = 60² and <var>b</var>² + <var>v</var>² = 80².</span>
  </>,
  <>
    Subtract the first speed equation from the second to cancel <var>v</var>². Substitute <var>b</var> = <var>a</var> + 28 and solve.
    <span className="chalk-equation">(<var>a</var> + 28)² − <var>a</var>² = 2800</span>
    <span className="chalk-equation">56<var>a</var> + 784 = 2800, so <var>a</var> = 36.</span>
  </>,
  <>
    Sherry’s velocity triangle gives <var>v</var> = √(60² − 36²) = 48 metres per minute. The crossing takes 264 ÷ 48 = 5.5 minutes.
  </>,
  <>
    Sherry moves east at 36 + 14 = 50 metres per minute relative to the bank. In 5.5 minutes she covers 275 metres east, half the starting separation.
    <span className="chalk-equation"><var>D</var> = 2 × 275 = <strong>550 metres</strong>.</span>
  </>,
];

export function ChalkSteps() {
  const hintId = useId();
  const stepsId = useId();
  const [hintVisible, setHintVisible] = useState(false);
  const [stepCount, setStepCount] = useState(0);
  const complete = stepCount === steps.length;

  return (
    <div className="classroom-work">
      <div className="chalk-controls">
        <button type="button" aria-controls={hintId} aria-expanded={hintVisible} onClick={() => setHintVisible(!hintVisible)}>
          {hintVisible ? 'Hide hint' : 'Hint'}
        </button>
        <button type="button" aria-controls={stepsId} aria-disabled={complete} onClick={() => setStepCount((count) => Math.min(count + 1, steps.length))}>
          {complete ? 'Approach complete' : stepCount === 0 ? 'Show the approach' : 'Next step'}
        </button>
      </div>
      <div aria-live="polite">
        <p id={hintId} className="chalk-hint" hidden={!hintVisible}>Split each swimmer’s velocity into horizontal and northward components. Which components does the current change?</p>
      </div>
      <ol id={stepsId} className="chalk-steps" aria-live="polite" aria-relevant="additions">
        {steps.slice(0, stepCount).map((step, index) => <li key={index}>{step}</li>)}
      </ol>
    </div>
  );
}
