import { portfolio } from '../content';
import { Artwork } from './artwork';
import { Icon } from './ui-icon';

export function Hero() {
  return (
    <section className="opening inset" id="home" tabIndex={-1} aria-labelledby="name">
      <div className="hero-layout">
        <div className="hero-type">
          <h1 id="name">
            <span className="entrance">{portfolio.firstName}</span>{' '}
            <span className="entrance">{portfolio.lastName}</span>
          </h1>
          <p className="descriptor entrance">{portfolio.descriptor}</p>
        </div>
        <Artwork />
      </div>
      <div className="opening-foot">
        <a className="jump micro" href="#index"><Icon name="down" /> Explore the index</a>
      </div>
    </section>
  );
}
