'use client';

import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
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
  const selectedFragment = useRef('');

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    let frame = 0;
    let wasAtBottom = false;

    function updateActive() {
      frame = 0;
      const readingLine = (header.current?.offsetHeight ?? 0) + 32;
      let current = 'home';

      sections.forEach((section) => {
        if (section && section.getBoundingClientRect().top <= readingLine) current = section.id;
      });

      const root = document.documentElement;
      const atBottom = root.scrollHeight > window.innerHeight && Math.ceil(window.scrollY + window.innerHeight) >= root.scrollHeight - 1;
      if (atBottom) {
        const selected = sections.find((section) => section?.id === selectedFragment.current);
        current = selected && selected.getBoundingClientRect().top > readingLine ? selected.id : 'contact';
      } else if (wasAtBottom) {
        selectedFragment.current = '';
      }
      wasAtBottom = atBottom;
      setActive(current);
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateActive);
    }

    function readFragment() {
      selectedFragment.current = window.location.hash.slice(1);
      scheduleUpdate();
    }

    const layout = new ResizeObserver(scheduleUpdate);
    layout.observe(document.body);
    if (header.current) layout.observe(header.current);

    readFragment();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', readFragment);
    return () => {
      cancelAnimationFrame(frame);
      layout.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', readFragment);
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

  function navigateToFragment(event: MouseEvent<HTMLAnchorElement>) {
    // Collapse the in-flow menu before the browser calculates the fragment scroll.
    if (open) flushSync(() => setOpen(false));

    const hash = event.currentTarget.hash;
    if (event.detail !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || hash !== window.location.hash) return;

    const section = document.getElementById(hash.slice(1));
    if (!section) return;

    event.preventDefault();
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: 'instant' });
  }

  return (
    <header
      className="masthead inset"
      data-tone={active === 'contact' ? 'dark' : 'light'}
      ref={header}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="masthead-inner">
        <a className="signature" href="#home" onClick={navigateToFragment}>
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
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? 'location' : undefined}
            onClick={(event) => {
              selectedFragment.current = id;
              setActive(id);
              navigateToFragment(event);
            }}
          >
            {title}
          </a>
        ))}
      </nav>
    </header>
  );
}
