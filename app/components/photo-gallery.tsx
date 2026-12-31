'use client';

import Image from 'next/image';
import { useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

import type { PortfolioImage } from '../content';

function GalleryImage({ entry, enlarged = false }: { entry: PortfolioImage; enlarged?: boolean }) {
  return (
    <Image
      src={entry.src}
      alt={entry.alt}
      width={entry.width}
      height={entry.height}
      sizes={enlarged ? '(max-width: 700px) 90vw, 880px' : '(max-width: 600px) 91vw, 42vw'}
    />
  );
}

export function PhotoGallery({ title, description, entries, layout = 'photography' }: {
  title: string;
  description: string;
  entries: readonly PortfolioImage[];
  layout?: 'photography' | 'exhibition';
}) {
  const headingId = useId();
  const dialogTitleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : entries[active];

  function open(event: MouseEvent<HTMLButtonElement>, index: number) {
    const modal = dialog.current;
    if (!modal || modal.open) return;
    opener.current = event.currentTarget;
    setActive(index);
    modal.showModal();
  }

  function browse(offset: number) {
    setActive((index) => index === null ? null : (index + offset + entries.length) % entries.length);
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (entries.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      browse(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  if (!entries.length) return null;

  return (
    <section className="beyond-section" aria-labelledby={headingId}>
      <header className="beyond-section-head">
        <h2 id={headingId}>{title}</h2>
        <p>{description}</p>
      </header>
      <ul className={`beyond-photo-grid beyond-gallery-${layout}`}>
        {entries.map((entry, index) => (
          <li key={entry.src}>
            <figure>
              <button
                type="button"
                className="beyond-photo-open"
                aria-haspopup="dialog"
                aria-label={`Open ${entry.caption || entry.alt}`}
                onClick={(event) => open(event, index)}
              >
                <GalleryImage entry={entry} />
              </button>
              <figcaption>{entry.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <dialog
        className="beyond-lightbox"
        ref={dialog}
        aria-labelledby={dialogTitleId}
        onKeyDown={handleKeys}
        onClose={() => {
          setActive(null);
          opener.current?.focus({ preventScroll: true });
        }}
      >
        <header className="beyond-lightbox-bar">
          <h3 id={dialogTitleId}>{title}</h3>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </header>
        {current && active !== null && (
          <>
            <figure>
              <div className="beyond-lightbox-image" style={{ aspectRatio: `${current.width} / ${current.height}` }}>
                <GalleryImage entry={current} enlarged />
              </div>
              <figcaption aria-live="polite">
                <a href={current.src} target="_blank" rel="noreferrer">{current.caption} · Full-size image ↗</a>
                <span className="micro">{active + 1} of {entries.length}</span>
              </figcaption>
            </figure>
            {entries.length > 1 && (
              <div className="beyond-lightbox-bar">
                <button type="button" onClick={() => browse(-1)}>Previous</button>
                <button type="button" onClick={() => browse(1)}>Next</button>
              </div>
            )}
          </>
        )}
      </dialog>
    </section>
  );
}
