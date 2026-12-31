import { contact, portfolio } from '../content';
import { FoldDrawing } from './fold-drawing';
import { Icon } from './ui-icon';

export function Contact() {
  return (
    <section className="contact inset" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div className="contact-top">
        <h2 id="contact-title">Contact</h2>
        <div className="closing-drawing"><FoldDrawing outline /></div>
        <dl className="contact-links">
          <div>
            <dt>GitHub</dt>
            <dd><a href={contact.githubUrl}>{contact.githubUrl.replace('https://', '')} <Icon name="external" /></a></dd>
          </div>
          <div>
            <dt>LinkedIn</dt>
            <dd>{contact.linkedinUrl && <a href={contact.linkedinUrl}>LinkedIn <Icon name="external" /></a>}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer inset">
      <div className="contact-foot">
        <span>{portfolio.firstName} {portfolio.lastName}</span>
        <a className="micro" href="#home">Back to top <Icon name="up" /></a>
      </div>
    </footer>
  );
}
