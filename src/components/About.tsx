import { education, facts } from '../data';
import SectionHead from './SectionHead';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <div className="wrap">
        <SectionHead number="01" title="About" note="IUG · Gaza · certificates" id="about-title" />
        <div className="about-grid">
          <div className="reveal">
            <p>
              I study <strong>Computer Engineering</strong> at the Islamic University of Gaza —
              fourth year now. The degree gave me the foundations:{' '}
              <strong>Java, Python, SQL, and Git</strong>. Web development is where I apply them,
              and I am still learning JavaScript and frameworks such as React and Next.js.
            </p>
            <p>
              So far that has meant two working systems, both built with assistance while learning:
              a bilingual Arabic/English platform that measures cybersecurity awareness for academic
              institutions in Gaza, and an Arabic right-to-left system that turned weekly
              electricity readings into summaries and Excel exports. Different problems, same
              pattern — take messy real-world data and make it clear.
            </p>
            <p>
              The certificates below are part of the same story: an AI training course with the IEEE
              Student Branch, ICDL computer skills, and English up to Level 12 — which is why my
              projects work in Arabic and English, not just one of them. I have not mastered the web
              stack yet, and this page does not pretend otherwise. Each project is practice with a
              real user at the end of it, and each one teaches me something the last one did not.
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
