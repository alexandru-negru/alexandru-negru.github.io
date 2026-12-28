export type Lang = 'ro' | 'en' | 'ru';
export type LaneId = 'work' | 'proj' | 'edu';
export type RunId = 'dev' | 'mt' | 'sk' | 'ws' | 'uni' | 'col';

export interface Entry {
  id?: string;
  /** Years rolled through while reading; null means the current year */
  years: (number | null)[];
  title: string;
  period: string[];
  org?: string;
  summary: string[];
  points: string[];
  tech: string[];
  link?: string;
  /** Page about the project, relative to the language path */
  page?: string;
  chart?: boolean;
}

export interface Row {
  term: string;
  items: string[];
}

export interface Cv {
  seo: { title: string; description: string };
  /** PDF shown first on the CV page */
  cvLang: 'ro' | 'en';
  role: string;
  availability: string;
  tagline: string;
  profile: string;
  aiProfile: string;
  nav: Record<'work' | 'projects' | 'skills' | 'contact', string>;
  titles: Record<'work' | 'projects' | 'skills' | 'education' | 'languages' | 'contact', string>;
  jobs: Entry[];
  projects: Entry[];
  education: Entry[];
  skills: Row[];
  languages: Row[];
  timeline: {
    lanes: Record<LaneId, string>;
    runs: Record<RunId, string>;
    short: Partial<Record<RunId, string>>;
    now: string;
  };
  chart: Record<'caption' | 'before' | 'after' | 'result', string>;
  actions: Record<
    'theme' | 'email' | 'view' | 'download' | 'details' | 'source' | 'top' | 'copy' | 'copied',
    string
  >;
  contact: {
    direct: string;
    profiles: string;
    visits: string;
  };
  viewer: Record<'back' | 'noViewer' | 'open', string>;
  form: Record<
    | 'title'
    | 'intro'
    | 'name'
    | 'email'
    | 'message'
    | 'send'
    | 'sending'
    | 'subject'
    | 'sent'
    | 'openedMailApp'
    | 'failed',
    string
  >;
}
