'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Icon } from './ui-icon';

const routeOrder = [
  { href: '/', title: 'Home' },
  { href: '/achievements', title: 'Achievements' },
  { href: '/mathematics', title: 'Mathematics' },
  { href: '/achievements/other', title: 'Other Academics & Sports' },
  { href: '/projects', title: 'Projects' },
  { href: '/experience', title: 'Experience' },
  { href: '/beyond', title: 'Beyond the Screen' },
] as const;

type Direction = -1 | 1;

function atEdge(direction: Direction) {
  const page = document.scrollingElement;
  if (!page) return false;
  return direction === 1 ? page.scrollHeight - page.scrollTop - page.clientHeight <= 2 : page.scrollTop <= 2;
}

function fromInteractiveSurface(target: EventTarget | null) {
  if (document.querySelector('dialog[open]')) return true;
  if (!(target instanceof Element)) return false;
  if (target.closest('input, textarea, select, [contenteditable], [data-scroll-interactive]')) return true;
  for (let parent = target.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
    if (parent.scrollHeight > parent.clientHeight && /^(auto|scroll)$/.test(getComputedStyle(parent).overflowY)) return true;
  }
  return false;
}

export function RouteContinuity() {
  const pathname = usePathname();
  const router = useRouter();
  const pending = useRef<{ href: string; direction: Direction; started: number } | null>(null);
  const lastChange = useRef(0);
  const index = routeOrder.findIndex(({ href }) => href === pathname);
  const previous = index < 1 ? undefined : routeOrder[index - 1];
  const next = index < 0 ? undefined : routeOrder[index + 1];

  useLayoutEffect(() => {
    const destination = pending.current;
    pending.current = null;
    lastChange.current = performance.now();
    if (destination?.href !== pathname) return;
    window.scrollTo({ top: destination.direction === 1 ? 0 : document.documentElement.scrollHeight, behavior: 'instant' });
  }, [pathname]);

  useEffect(() => {
    let edgeIntent: { direction: Direction; distance: number; since: number; last: number } | null = null;
    let wheelTimer: number | undefined;
    let touch: { x: number; y: number; top: boolean; bottom: boolean } | null = null;

    function advance(direction: Direction) {
      const route = direction === 1 ? next : previous;
      const now = performance.now();
      if (!route || (pending.current && now - pending.current.started < 2200) || now - lastChange.current < 950) return;
      pending.current = { href: route.href, direction, started: now };
      router.push(route.href, { scroll: false });
    }

    function onWheel(event: WheelEvent) {
      window.clearTimeout(wheelTimer);
      const direction = event.deltaY > 0 ? 1 : -1;
      if (event.defaultPrevented || event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX) ||
        fromInteractiveSurface(event.target) || !atEdge(direction)) {
        edgeIntent = null;
        return;
      }
      const now = performance.now();
      const distance = Math.min(115, Math.abs(event.deltaY) * (event.deltaMode ? 22 : 1));
      if (!edgeIntent || edgeIntent.direction !== direction || now - edgeIntent.last > 420) {
        edgeIntent = { direction, since: now, distance: 0, last: now };
      }
      edgeIntent.distance += distance;
      edgeIntent.last = now;
      if (edgeIntent.distance >= 145 && now - edgeIntent.since >= 100) {
        wheelTimer = window.setTimeout(() => {
          if (atEdge(direction)) advance(direction);
          edgeIntent = null;
        }, 170);
      }
    }

    function onTouchStart(event: TouchEvent) {
      touch = null;
      if (event.touches.length !== 1 || fromInteractiveSurface(event.target)) return;
      const { clientX, clientY } = event.touches[0];
      touch = { x: clientX, y: clientY, top: atEdge(-1), bottom: atEdge(1) };
    }

    function onTouchEnd(event: TouchEvent) {
      const start = touch;
      touch = null;
      if (!start || event.touches.length || event.defaultPrevented) return;
      const { clientX, clientY } = event.changedTouches[0];
      const distance = start.y - clientY;
      if (Math.abs(distance) < 82 || Math.abs(distance) < Math.abs(start.x - clientX) * 1.5) return;
      if (distance > 0 && start.bottom && atEdge(1)) advance(1);
      if (distance < 0 && start.top && atEdge(-1)) advance(-1);
    }

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.clearTimeout(wheelTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [next, previous, router]);

  if (!previous && !next) return null;
  return (
    <nav className="route-rail inset" aria-label="Previous and next chapters">
      {previous && <Link href={previous.href}><Icon name="left" /><span><span className="micro">Previous</span>{previous.title}</span></Link>}
      {next && <Link className="route-next" href={next.href}><span><span className="micro">Next</span>{next.title}</span><Icon name="right" /></Link>}
    </nav>
  );
}
