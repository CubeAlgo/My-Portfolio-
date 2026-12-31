import Image from 'next/image';
import { photographs } from '../content';
import { ChapterDrawing } from './chapter-drawing';

export function PhotoGallery() {
  return (
    <section className="photo-gallery" aria-labelledby="photos-title">
      <h2 id="photos-title">Photography</h2>
      {photographs.length ? (
        <ul className="photo-grid">
          {photographs.map(({ src, alt, width, height, caption }) => (
            <li key={src}>
              <figure>
                <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 760px) 90vw, 42vw" />
                <figcaption>{caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <div className="photo-placeholder">
          <ChapterDrawing chapter="beyond" />
          <p>Photographs to be added.</p>
        </div>
      )}
    </section>
  );
}
