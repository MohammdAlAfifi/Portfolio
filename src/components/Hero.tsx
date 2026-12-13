import { heroMeta, profile } from '../data';
import { ArrowDownIcon, GitHubIcon } from './Icons';

export default function Hero() {
  return (
    <div className="hero">
      <div className="wrap hero-grid">
        <div>
          <span className="status reveal in">
            <span className="dot" aria-hidden="true" />
            {profile.status}
          </span>
          <h1 className="reveal in d1">
            Mohammed
            <br />
            Alafifi<span className="ital">.</span>
          </h1>
          <p className="positioning reveal in d2">{profile.positioning}</p>
          <p className="role reveal in d2">{profile.summary}</p>
          <div className="hero-actions reveal in d3">
            <a className="btn btn-gold" href="#projects">
              View projects
              <ArrowDownIcon />
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact me
            </a>
            <a
              className="hero-text-link"
              href={profile.github}
              aria-label="Mohammed Alafifi on GitHub"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>
          <div className="hero-meta reveal in d3">
            {heroMeta.map((m) => (
              <div key={m.label}>
                <b>{m.value}</b>
                {m.label}
              </div>
            ))}
          </div>
        </div>

        <figure className="portrait reveal in d2">
          <div className="portrait-frame">
            <img
              src={`${import.meta.env.BASE_URL}%D8%B5%D9%88%D8%B1%D8%A9%20%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9.jpeg`}
              alt="Portrait of Mohammed Alafifi"
              width={413}
              height={531}
            />
          </div>
          <figcaption>
            Mohammed Alafifi
            <span>Computer Engineering · IUG</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
