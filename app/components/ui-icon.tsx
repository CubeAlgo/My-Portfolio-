const paths = {
  left: 'M14 8H2m5-5L2 8l5 5',
  right: 'M2 8h12M9 3l5 5-5 5',
  down: 'M8 2v12m-5-5 5 5 5-5',
  up: 'M8 14V2m-5 5 5-5 5 5',
  layers: 'm1.5 5 6.5-3 6.5 3L8 8 1.5 5Zm0 3L8 11l6.5-3m-13 3L8 14l6.5-3',
  menu: 'M2 5h12M2 11h12',
  close: 'm3 3 10 10M13 3 3 13',
  plus: 'M2 8h12M8 2v12',
  minus: 'M2 8h12',
  external: 'M4 12 12 4M5 4h7v7',
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15">
      <path d={paths[name]} />
    </svg>
  );
}
