import { useId } from 'react';

export function FoldDrawing({ outline = false }: { outline?: boolean }) {
  const id = useId();
  return (
    <svg className="fold-drawing" viewBox="0 0 530 406" aria-hidden="true">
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
            <path d="M72 282 306 38 257 209 115 358Z" fill={`url(#${id}-ivory)`} />
            <path d="M306 38 402 105 257 209Z" fill={`url(#${id}-slate)`} />
            <path d="M257 209 402 105 484 162 380 280 272 314Z" fill={`url(#${id}-blue)`} />
            <path d="M115 358 257 209 272 314 218 374Z" fill="#bcc5d4" />
            <path d="M272 314 380 280 333 356 218 374Z" fill="#213362" />
            <path d="M154 249 337 188 433 208 242 281Z" fill={`url(#${id}-rose)`} />
            <path d="M242 281 433 208 366 276 275 326Z" fill="#763b4b" />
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
