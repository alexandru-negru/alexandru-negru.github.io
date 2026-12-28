export type Lang = 'ro' | 'en';
export type LaneId = 'work' | 'proj' | 'edu';
export type RunId = 'dev' | 'mt' | 'sk' | 'ws' | 'uni' | 'col';

export interface Entry {
  /** Ancora la care duce axa timpului */
  id?: string;
  /** Anii parcurși în timpul citirii; null înseamnă anul curent */
  years: (number | null)[];
  title: string;
  period: string[];
  org?: string;
  summary: string[];
  points: string[];
  tech: string[];
  link?: string;
  chart?: boolean;
}

export interface Row {
  term: string;
  items: string[];
}

export interface Cv {
  seo: { title: string; description: string };
  role: string;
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
  actions: Record<'email' | 'download' | 'source' | 'top' | 'copy' | 'copied', string>;
  contact: {
    direct: string;
    profiles: string;
    localTime: string;
    files: { lang: string; label: string }[];
  };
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
