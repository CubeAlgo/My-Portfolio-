'use client';

import Image from 'next/image';
import { useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';

type Photograph = { src: string; alt: string; width: number; height: number; caption: string };
type GalleryEntry = Omit<Photograph, 'src' | 'alt'> & { src?: string; alt?: string };

const placeholders: GalleryEntry[] = [
  { width: 900, height: 600, caption: 'Landscape frame' },
  { width: 450, height: 600, caption: 'Portrait frame' },
  { width: 600, height: 600, caption: 'Square frame' },
];

function GalleryImage({ entry, enlarged = false }: { entry: GalleryEntry; enlarged?: boolean }) {
  const { src, alt, width, height } = entry;

  if (src) {
    return (
      <Image
        src={src}
        alt={alt ?? ''}
        width={width}
        height={height}
        sizes={enlarged ? '(max-width: 700px) 90vw, 880px' : '(max-width: 600px) 91vw, 42vw'}
      />
    );
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path d={`M18 18H${width - 18}V${height - 18}H18Z M18 18 ${width - 18} ${height - 18} M${width - 18} 18 18 ${height - 18}`} />
      <circle cx={width / 2} cy={height / 2} r="35" />
      <path d={`M${width / 2 - 13} ${height / 2}h26 m-13 -13v26`} />
    </svg>
  );
}

export function PhotoGallery({ photographs }: { photographs: readonly Photograph[] }) {
  const headingId = useId();
  const dialogTitleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const hasPhotos = photographs.length > 0;
  const entries = hasPhotos ? photographs : placeholders;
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
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      browse(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return (
    <section className="beyond-section" aria-labelledby={headingId}>
      <header className="beyond-section-head">
        <h2 id={headingId}>Photography</h2>
        {!hasPhotos && <p>Photographs will be added to this gallery.</p>}
      </header>
      <ul className={`beyond-photo-grid${hasPhotos ? '' : ' beyond-photo-frames'}`}>
        {entries.map((entry, index) => (
          <li key={entry.src ?? entry.caption}>
            <figure>
              <button
                type="button"
                className="beyond-photo-open"
                aria-haspopup="dialog"
                aria-label={`Open ${entry.caption || entry.alt || `photo ${index + 1}`}`}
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
          <h3 id={dialogTitleId}>{hasPhotos ? 'Photography' : 'Gallery preview'}</h3>
          <button type="button" onClick={() => dialog.current?.close()}>Close <span aria-hidden="true">×</span></button>
        </header>
        {current && active !== null && (
          <>
            <figure>
              <div className="beyond-lightbox-image" style={{ aspectRatio: `${current.width} / ${current.height}` }}>
                <GalleryImage entry={current} enlarged />
              </div>
              <figcaption aria-live="polite">
                <span>{current.caption || current.alt}</span>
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
