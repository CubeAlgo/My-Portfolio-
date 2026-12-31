import { ChapterIndex } from './components/chapter-index';
import { Contact, Footer } from './components/contact';
import { Hero } from './components/hero';
import { Navigation } from './components/navigation';

export default function HomePage() {
  return (
    <>
      <a className="skip-link micro" href="#home">Skip to content</a>
      <Navigation />
      <main>
        <Hero />
        <ChapterIndex />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
