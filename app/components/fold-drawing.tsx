import { useId } from 'react';

const faces = [
  { plane: 0, path: 'M72 282 306 38 257 209 115 358Z', fill: 'ivory' },
  { plane: 0, path: 'M306 38 402 105 257 209Z', fill: 'slate' },
  { plane: 1, path: 'M257 209 402 105 484 162 380 280 272 314Z', fill: 'blue' },
  { plane: 0, path: 'M115 358 257 209 272 314 218 374Z', fill: '#bcc5d4' },
  { plane: 1, path: 'M272 314 380 280 333 356 218 374Z', fill: '#213362' },
  { plane: 2, path: 'M154 249 337 188 433 208 242 281Z', fill: 'rose' },
  { plane: 2, path: 'M242 281 433 208 366 276 275 326Z', fill: '#763b4b' },
];

export const planeNames = ['Ivory foundation', 'Cobalt facet', 'Burgundy fold'] as const;

type PlaneControls = {
  active: number | null;
  hovered: number | null;
  select: (plane: number) => void;
  hover: (plane: number | null) => void;
};

export function FoldDrawing({ outline = false, controls, describedBy }: {
  outline?: boolean;
  controls?: PlaneControls;
  describedBy?: string;
}) {
  const id = useId();
  return (
    <svg className="fold-drawing" viewBox="0 0 530 406" aria-hidden={controls ? undefined : true} role={controls ? "group" : undefined} aria-label={controls ? "Folded sculpture planes" : undefined} aria-describedby={describedBy}>
      {!outline && (
        <>
          <defs>
            <linearGradient id={`${id}-ivory`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#faf8ef" /><stop offset="1" stopColor="#c5c6cf" /></linearGradient>
            <linearGradient id={`${id}-slate`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#a1adcb" /><stop offset="1" stopColor="#505d87" /></linearGradient>
            <linearGradient id={`${id}-blue`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#496bea" /><stop offset="1" stopColor="#193891" /></linearGradient>
            <linearGradient id={`${id}-rose`} x1="0" x2="1" y1="0" y2="1"><stop stopColor="#d5adb0" /><stop offset="1" stopColor="#a56d7e" /></linearGradient>
            <radialGradient id={`${id}-shadow`}><stop stopColor="#43475c" stopOpacity=".24" /><stop offset="1" stopColor="#43475c" stopOpacity="0" /></radialGradient>
          </defs>
          <g className="solids">
            <ellipse cx="273" cy="362" rx="208" ry="25" fill={`url(#${id}-shadow)`} />
            {faces.map(({ plane, path, fill }, index) => {
              const navigable = index === 0 || index === 2 || index === 6;
              return (
                <path
                  key={path}
                  className={controls ? 'fold-face' : undefined}
                  d={path}
                  fill={fill.startsWith('#') ? fill : `url(#${id}-${fill})`}
                  data-highlight={controls?.hovered === plane || controls?.active === plane}
                  role={controls && navigable ? 'button' : undefined}
                  tabIndex={controls && navigable ? 0 : undefined}
                  aria-hidden={controls && !navigable ? true : undefined}
                  aria-label={controls && navigable ? planeNames[plane] : undefined}
                  aria-pressed={controls && navigable ? controls.active === plane : undefined}
                  onClick={controls ? () => controls.select(plane) : undefined}
                  onPointerEnter={controls ? () => controls.hover(plane) : undefined}
                  onPointerLeave={controls ? () => controls.hover(null) : undefined}
                  onFocus={controls && navigable ? () => controls.hover(plane) : undefined}
                  onBlur={controls && navigable ? () => controls.hover(null) : undefined}
                  onKeyDown={controls && navigable ? (event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      controls.select(plane);
                    }
                  } : undefined}
                />
              );
            })}
          </g>
        </>
      )}
      <g className="art-contour" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M72 282 306 38 402 105 484 162 380 280 333 356 218 374 115 358ZM306 38 257 209 115 358M402 105 257 209 272 314 218 374M272 314 380 280M154 249 337 188 433 208 366 276 275 326 242 281ZM154 249 242 281 433 208" />
        <path className="construction" d="M72 282H484M306 38V374M115 358 402 105M337 188V356" strokeDasharray="4 5" />
      </g>
    </svg>
  );
}
