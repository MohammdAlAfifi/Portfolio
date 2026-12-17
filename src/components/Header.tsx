import { useState } from 'react';
import { profile } from '../data';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="brand" href="#main" aria-label="Mohammed Alafifi — home">
          <span className="mono" aria-hidden="true">
            MA
          </span>
          <span className="bname">
            {profile.name}
            <span>{profile.role}</span>
          </span>
        </a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="section-links"
          onClick={() => setOpen((value) => !value)}
        >
          Menu
        </button>
        <nav id="section-links" className={`links${open ? ' open' : ''}`} aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Contact me
        </a>
      </div>
    </header>
  );
}
