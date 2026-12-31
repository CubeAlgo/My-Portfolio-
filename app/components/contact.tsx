import { contact, portfolio } from '../content';
import { FoldDrawing } from './fold-drawing';
import { Icon } from './ui-icon';

function ContactDetails() {
  const methods = [
    { label: 'Email', href: `mailto:${contact.email}`, text: contact.email },
    { label: 'LinkedIn', href: contact.linkedinUrl, text: 'LinkedIn profile' },
    { label: 'GitHub', href: contact.githubUrl, text: 'github.com/CubeAlgo' },
    { label: 'Art of Problem Solving', href: contact.aopsUrl, text: 'cubealgo15' },
  ];

  return (
    <dl className="contact-links">
      {methods.map(({ label, href, text }) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd><a href={href}>{text} <Icon name="external" /></a></dd>
        </div>
      ))}
    </dl>
  );
}

export function ContactCallout() {
  return (
    <section className="contact inset" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-top">
        <div><h2 id="contact-title">Contact</h2><p>Have a problem, a project, or a good book to share? I’d love to hear from you.</p></div>
        <div className="closing-drawing"><FoldDrawing /></div>
        <ContactDetails />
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
