'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { chapters } from '../content';
import { Icon } from './ui-icon';
import { ThemeSwitcher } from './theme-switcher';

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current !== pathname) {
      previousPath.current = pathname;
      const destination = window.location.hash === '#contact' ? 'contact' : 'main-content';
      document.getElementById(destination)?.focus({ preventScroll: true });
    }
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 761px)');
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener('change', closeOnDesktop);
    return () => desktop.removeEventListener('change', closeOnDesktop);
  }, []);

  useEffect(() => {
    if (open) nav.current?.querySelector('a')?.focus();
  }, [open]);

  function closeMenu() {
    if (open) {
      toggle.current?.focus();
      setOpen(false);
    }
  }

  return (
    <header
      className="masthead inset"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          event.preventDefault();
          closeMenu();
        }
      }}
    >
      <div className="masthead-inner">
        <Link className="signature" href="/" aria-label="Home" aria-current={pathname === '/' ? 'page' : undefined} onNavigate={closeMenu}>
          AP <span aria-hidden="true">/</span>
        </Link>
        <ThemeSwitcher />
        <button className="menu-toggle micro" type="button" ref={toggle} aria-expanded={open} aria-controls="portfolio-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <Icon name={open ? 'close' : 'menu'} />
        </button>
      </div>
      <nav className="navigation micro" id="portfolio-nav" aria-label="Portfolio" data-open={open} ref={nav}>
        <Link href="/achievements" aria-current={pathname.startsWith('/achievements') ? 'page' : undefined} onNavigate={closeMenu}>Achievements</Link>
        {chapters.map(({ id, title }) => (
          <Link key={id} href={`/${id}`} aria-current={pathname === `/${id}` ? 'page' : undefined} onNavigate={closeMenu}>
            {title}
          </Link>
        ))}
        {pathname === '/'
          ? <a href="/#contact" onClick={closeMenu}>Contact</a>
          : <Link href="/#contact" onNavigate={closeMenu}>Contact</Link>}
      </nav>
    </header>
  );
}
