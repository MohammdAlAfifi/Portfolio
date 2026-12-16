import { skillGroups } from '../data';
import SectionHead from './SectionHead';

export default function Skills() {
  return (
    <section id="skills" className="skills-band" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead number="02" title="Skills" note="Foundations + learning" id="skills-title" />
        <div className="skill-groups">
          {skillGroups.map((group, i) => (
            <div key={group.title} className={`skill-group reveal${i ? ` d${i}` : ''}`}>
              <h3>{group.title}</h3>
              <p>{group.blurb}</p>
              <ul className="chips">
                {group.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
