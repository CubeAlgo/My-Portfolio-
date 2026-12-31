import Link from 'next/link';
import { contact, portfolio } from '../content';
import { FoldDrawing } from './fold-drawing';
import { Icon } from './ui-icon';

export function ContactDetails() {
  const methods = [
    { label: 'Email', href: contact.email ? `mailto:${contact.email}` : '', text: contact.email },
    { label: 'LinkedIn', href: contact.linkedinUrl, text: 'LinkedIn profile' },
    { label: 'GitHub', href: contact.githubUrl, text: 'github.com/CubeAlgo' },
  ];

  return (
    <dl className="contact-links">
      {methods.map(({ label, href, text }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{href ? <a href={href}>{text} <Icon name="external" /></a> : 'Not listed'}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactCallout() {
  return (
    <section className="contact inset" aria-labelledby="contact-title">
      <div className="contact-top">
        <h2 id="contact-title">Contact</h2>
        <div className="closing-drawing"><FoldDrawing outline /></div>
        <Link className="text-link micro" href="/contact">Open contact page <Icon name="external" /></Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer inset">
      <div className="contact-foot">
        <span>{portfolio.firstName} {portfolio.lastName}</span>
        <a className="micro" href="#top">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
