import { profile } from '../data';

export default function Header() {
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
        <nav className="links" aria-label="Sections">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </div>
    </header>
  );
}
