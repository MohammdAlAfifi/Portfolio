import { profile } from '../data';
import { GitHubIcon, LinkedInIcon } from './Icons';

export default function Footer() {
  return (
    <footer>
      <div className="wrap foot-in">
        <p>
          <span className="serif-it">{profile.name}</span> &nbsp;·&nbsp; {profile.location}
        </p>
        <div className="foot-links">
          <a href={profile.github}>
            <GitHubIcon />
            GitHub
          </a>
          <a href={profile.linkedin}>
            <LinkedInIcon />
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
        </div>
      </div>
    </footer>
  );
}
