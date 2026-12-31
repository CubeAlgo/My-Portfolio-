import type { ReactNode } from 'react';

export default function PageTemplate({ children }: { children: ReactNode }) {
  return <main className="page-turn" id="main-content" tabIndex={-1}>{children}</main>;
}
