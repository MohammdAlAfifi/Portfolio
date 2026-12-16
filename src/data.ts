/**
 * Content model for the portfolio. All copy lives here; components only
 * present it. Adding a project or credential is one object in this file.
 * Facts are verified only — no invented metrics, jobs, or certificates.
 */

export interface Profile {
  name: string;
  role: string;
  /** One-line positioning statement shown in the hero. */
  positioning: string;
  /** Short supporting paragraph under the positioning line. */
  summary: string;
  status: string;
  email: string;
  github: string;
  linkedin: string;
  location: string;
  university: string;
}

export const profile: Profile = {
  name: 'Mohammed Alafifi',
  role: 'Computer Engineering · Web Development',
  positioning: 'Computer engineering, applied to the web.',
  summary:
    'Fourth-year Computer Engineering student at the Islamic University of Gaza. My foundations are Java, Python, SQL, and Git; right now I am learning JavaScript, React, and Next.js by building bilingual, data-driven web systems.',
  status: 'Fourth year · Islamic University of Gaza',
  email: 'mohammedahmedalafifi@gmail.com',
  github: 'https://github.com/MohammdAlAfifi',
  linkedin: 'https://www.linkedin.com/in/mohammed-a-alafifi/',
  location: 'Gaza, Palestine',
  university: 'Islamic University of Gaza',
};

export interface HeroMeta {
  value: string;
  label: string;
}

export const heroMeta: HeroMeta[] = [
  { value: 'Gaza, Palestine', label: 'Based in' },
  { value: 'Arabic · English Level 12', label: 'Languages' },
  { value: 'Islamic University of Gaza', label: 'Computer Engineering' },
  { value: 'Java · Python · SQL · Git', label: 'Foundations' },
  { value: 'JavaScript · React · Next.js', label: 'Currently learning' },
];

export interface Fact {
  term: string;
  value: string;
  note?: string;
}

export const facts: Fact[] = [
  {
    term: 'University',
    value: 'Islamic University of Gaza',
    note: 'Computer Engineering — fourth year',
  },
  { term: 'Location', value: 'Gaza, Palestine' },
  {
    term: 'Focus',
    value: 'Web development',
    note: 'Interfaces, data, and exports',
  },
  {
    term: 'Currently learning',
    value: 'JavaScript · React · Next.js',
    note: 'TypeScript · PostgreSQL · Supabase',
  },
  { term: 'Languages', value: 'Arabic — native', note: 'English — Level 12, certified' },
  {
    term: 'Certificates',
    value: 'AI · ICDL · English 12',
    note: 'IEEE Student Branch · CSCED · Smart Center',
  },
  {
    term: 'Tawjihi',
    value: 'Scientific Stream — 97.1%',
    note: 'Alkarmel Secondary Boys School, 2023',
  },
];

export interface Credential {
  kind: 'Education' | 'Certification';
  title: string;
  institution: string;
  detail: string;
  period: string;
}

export const education: Credential[] = [
  {
    kind: 'Education',
    title: 'Computer Engineering — fourth year',
    institution: 'Islamic University of Gaza',
    detail:
      'Engineering studies alongside front-end practice: Java, Python, SQL, and Git learned through coursework and projects.',
    period: 'In progress',
  },
  {
    kind: 'Education',
    title: 'General Secondary Education (Tawjihi) — Scientific Stream',
    institution: 'Alkarmel Secondary Boys School',
    detail: 'Completed the Scientific Stream with an average of 97.1%.',
    period: '2022 – 2023',
  },
  {
    kind: 'Certification',
    title: 'Artificial Intelligence — training course',
    institution: 'Islamic University of Gaza · IEEE Student Branch',
    detail:
      '24-hour online training course presented by Dr Rowanda Ahmed, part of the “getting back to learning” initiative — eight 3-hour sessions via Zoom.',
    period: '23 July – 15 August 2024',
  },
  {
    kind: 'Certification',
    title: 'International Computer Driving License (ICDL)',
    institution: 'Islamic University of Gaza — CSCED',
    detail:
      '50-hour training course completed at the Community Service & Continuing Education Deanship.',
    period: '15 August – 1 October 2023',
  },
  {
    kind: 'Certification',
    title: 'English Language — Level 12',
    institution: 'Smart International Center',
    detail:
      'Licensed by the Ministry of Education and Higher Education. Final grade Excellent, 30 training hours, alongside Arabic as my native language.',
    period: 'Issued 21 April 2022',
  },
];

export interface SkillGroup {
  title: string;
  blurb: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Web — learning now',
    blurb: 'JavaScript and its frameworks, learned by building real pages and systems.',
    skills: ['JavaScript', 'React', 'Next.js', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    title: 'Engineering foundations',
    blurb: 'Programming and data basics from my Computer Engineering studies.',
    skills: ['Java', 'Python', 'SQL', 'Git'],
  },
  {
    title: 'Data & tools',
    blurb: 'Storing records, querying them, and shipping the result.',
    skills: ['PostgreSQL', 'Supabase', 'GitHub', 'Excel export', 'Arabic RTL'],
  },
];

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'live' | 'code';
}

/** A selected-work entry, written as a short case study. */
export interface Project {
  index: string;
  status: string;
  title: string;
  /** The problem or need, in plain language. */
  context: string;
  /** What was actually built. */
  built: string;
  /** Current status / who it serves. Qualitative only. */
  outcome: string;
  /** Key features or decisions worth naming. */
  features: string[];
  stack: string[];
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    index: 'P-01',
    status: 'Learning project · Live',
    title: 'CyberAwareGaza',
    context:
      'Academic institutions in Gaza need a practical way to understand how aware their people are of everyday cybersecurity risks — not a lecture, but something measurable and personal.',
    built:
      'Built with assistance while learning: a bilingual cybersecurity awareness and risk-evaluation platform. Visitors work through a short set of realistic scenarios and receive a personalized result showing where their security awareness stands and where it can improve.',
    outcome:
      'Live and open to visitors in Arabic and English, designed for academic institutions in Gaza.',
    features: [
      'Bilingual experience, Arabic and English',
      '8 scenario-based questions',
      'Personalized risk result for each visitor',
      'Designed for academic institutions in Gaza',
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    links: [
      { label: 'Live site', href: 'https://cyberawaregaza.vercel.app', kind: 'live' },
      {
        label: 'Source code',
        href: 'https://github.com/MohammdAlAfifi/CyberAwareGaza',
        kind: 'code',
      },
    ],
  },
  {
    index: 'P-02',
    status: 'Private/internal system · In practical use',
    title: 'Electricity Usage Management System',
    context:
      'Weekly electricity meter readings — home use and water pumping — were tracked by hand, which made weekly totals slow to produce and hard to review.',
    built:
      'Built with assistance while learning: an Arabic, right-to-left system for recording weekly meter readings and turning them into clear consumption summaries, with Excel exports for records and sharing.',
    outcome:
      'Private/internal system — live link not publicly shared. Used in practice every week, replacing manual bookkeeping with a reliable, reviewable record.',
    features: [
      'Full Arabic RTL interface',
      'Weekly readings for home use and water pumping',
      'Consumption summaries per week',
      'Excel exports for records and sharing',
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Arabic RTL', 'Excel export'],
    links: [],
  },
];
