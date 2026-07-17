import { FormEvent, useState } from 'react';
import { contactEmail, contactPhone } from '../data/portfolioData';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `Portfolio enquiry from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSent(true);
  }

  return (
    <section id="contact" className="section-block contact-block">
      <div className="contact-intro">
        <p className="eyebrow">Say hello</p>
        <h2>Let’s build something memorable together.</h2>
        <p>Reach out for portfolio website design, UX-led landing pages, or brand refresh projects.</p>
        <div className="contact-actions">
          <a className="contact-button" href={`mailto:${contactEmail}`}>
            Email me
          </a>
          <a className="contact-detail-link" href={`tel:${contactPhone}`}>
            {contactPhone}
          </a>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="contact-name">Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Your name"
          />
        </div>
        <div className="form-row">
          <label htmlFor="contact-email">Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
          />
        </div>
        <div className="form-row">
          <label htmlFor="contact-message">Message</label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={5}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Tell me about your project…"
          />
        </div>
        <button className="contact-button" type="submit">
          Send message
        </button>
        {sent ? <p className="form-status">Your email client should now be open — thanks for reaching out!</p> : null}
      </form>
    </section>
  );
}
