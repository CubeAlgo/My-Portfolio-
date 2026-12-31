'use client';

import { useEffect, useRef, useState } from 'react';
import { chapters, portfolio } from '../content';
import { Icon } from './ui-icon';

const links = [
  { id: 'home', title: 'Home' },
  ...chapters,
  { id: 'contact', title: 'Contact' },
];

export function Navigation() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    let frame = 0;

    function updateActive() {
      frame = 0;
      const readingLine = (header.current?.offsetHeight ?? 0) + 32;
      let current = 'home';

      sections.forEach((section) => {
        if (section && section.getBoundingClientRect().top <= readingLine) current = section.id;
      });

      const root = document.documentElement;
      if (root.scrollHeight > window.innerHeight && Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight - 1) {
        current = 'contact';
      }

      setActive(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActive);
    }

    const layout = new ResizeObserver(scheduleUpdate);
    layout.observe(document.body);
    if (header.current) layout.observe(header.current);

    updateActive();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      layout.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  return (
    <header
      className="masthead inset"
      data-tone={active === 'contact' ? 'dark' : 'light'}
      ref={header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="masthead-inner">
        <a className="signature" href="#home" onClick={() => setOpen(false)}>
          {portfolio.firstName} {portfolio.lastName}
        </a>
        <button
          className="menu-toggle micro"
          type="button"
          ref={toggle}
          aria-expanded={open}
          aria-controls="portfolio-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'} <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <nav className="navigation micro" id="portfolio-nav" aria-label="Portfolio" data-open={open}>
        {links.map(({ id, title }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>
            {title}
          </a>
        ))}
      </nav>
    </header>
  );
}
