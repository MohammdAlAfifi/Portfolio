import { education, facts } from '../data';
import SectionHead from './SectionHead';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead number="01" title="About" note="Who I am" id="about-title" />
        <div className="about-grid">
          <div className="reveal">
            <p>
              I am a <strong>fourth-year Computer Engineering student</strong> at the Islamic
              University of Gaza and a front-end developer learning to build complete, full-stack
              web applications — from the interface a person touches to the database behind it.
            </p>
            <p>
              My work so far has been shaped by{' '}
              <span className="serif-it">real needs around me</span>: a bilingual platform that
              helps academic institutions in Gaza understand their cybersecurity risk, and an Arabic
              system that replaced manual weekly electricity bookkeeping with clear summaries and
              exports. I care about software that is calm, precise, and genuinely useful to the
              people who rely on it.
            </p>
            <p>
              Alongside my studies I have learned <strong>Java, Python, SQL, and Git</strong>. I am
              currently practicing front-end development and continuously learning, improving over
              time with React, Next.js, and TypeScript — with every new project, I aim to deepen my
              skills and build something better than the last.
            </p>
          </div>
          <dl className="facts reveal d1">
            {facts.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>
                  {f.value}
                  {f.note && <small>{f.note}</small>}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="credentials reveal">
          <h3 className="credentials-title">Education &amp; certification</h3>
          <div className="credential-grid">
            {education.map((item) => (
              <article key={item.title} className="credential">
                <p className="credential-kind">{item.kind}</p>
                <h4>{item.title}</h4>
                <p className="credential-inst">{item.institution}</p>
                <p className="credential-detail">{item.detail}</p>
                <p className="credential-period">{item.period}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
