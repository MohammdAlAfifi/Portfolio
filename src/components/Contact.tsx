import { useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import { MailIcon } from './Icons';

export default function Contact() {
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    let ok: boolean;
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(profile.email);
        ok = true;
      } catch {
        ok = false;
      }
    } else {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
    }
    setCopied(ok);
    setMessage(ok ? 'Copied ✓' : profile.email);
    if (ok) {
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setMessage(''), 2600);
    }
  }

  return (
    <section id="contact" className="contact-band" aria-labelledby="contact-title">
      <div className="wrap">
        <span className="no reveal">04 — Contact</span>
        <h2 id="contact-title" className="reveal d1">
          Let&rsquo;s build something <span className="ital">useful</span> together.
        </h2>
        <p className="reveal d2">
          I am open to opportunities and collaborations in front-end and full-stack web development.
          The fastest way to reach me is by email.
        </p>
        <div className="contact-actions reveal d2">
          <a className="btn btn-gold" href={`mailto:${profile.email}`}>
            <MailIcon />
            {profile.email}
          </a>
          <a className="btn btn-ghost" href={profile.linkedin}>
            LinkedIn
          </a>
          <a className="btn btn-ghost" href={profile.github}>
            GitHub
          </a>
        </div>
        <p className="email-line reveal d3">
          Prefer to copy it?
          <button type="button" onClick={copyEmail}>
            Copy email address
          </button>
          <span role="status" aria-live="polite" className={copied ? 'copied' : undefined}>
            {message}
          </span>
        </p>
      </div>
    </section>
  );
}
