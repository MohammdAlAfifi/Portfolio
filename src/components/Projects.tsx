import { projects } from '../data';
import { ArrowUpRightIcon, GitHubIcon } from './Icons';
import SectionHead from './SectionHead';

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionHead number="03" title="Projects" note="Built while learning" id="projects-title" />
        {projects.map((project) => (
          <article key={project.title} className="project reveal">
            <div className="idx" aria-hidden="true">
              {project.index}
            </div>
            <div>
              <span className="tag">{project.status}</span>
              <h3>{project.title}</h3>

              <dl className="case">
                <div>
                  <dt>Context</dt>
                  <dd>{project.context}</dd>
                </div>
                <div>
                  <dt>What I built</dt>
                  <dd>{project.built}</dd>
                </div>
                <div>
                  <dt>Outcome</dt>
                  <dd>{project.outcome}</dd>
                </div>
              </dl>

              <ul className="features" aria-label={`${project.title} key features`}>
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>

              <div className="foot">
                <ul className="stack" aria-label={`${project.title} tech stack`}>
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <div className="plinks">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      className={`plink ${link.kind}`}
                      href={link.href}
                      aria-label={`${project.title} — ${link.label}`}
                    >
                      {link.kind === 'code' && <GitHubIcon />}
                      {link.label}
                      {link.kind === 'live' && <ArrowUpRightIcon />}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
