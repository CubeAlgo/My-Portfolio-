import type { Metadata } from 'next';
import { ContactDetails } from '../components/contact';
import { FoldDrawing } from '../components/fold-drawing';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact information and profiles for Avneet Prakash.',
};

export default function ContactPage() {
  return (
    <article className="chapter-page contact-page inset">
      <div className="contact-page-layout">
        <header><p className="micro chapter-kicker">Chapter 05</p><h1>Contact</h1></header>
        <ContactDetails />
        <div className="contact-page-drawing"><FoldDrawing outline /></div>
      </div>
    </article>
  );
}
