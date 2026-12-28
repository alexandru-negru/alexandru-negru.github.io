import { Lang } from './content/cv.model';

export const SITE = {
  url: 'https://alexandru-negru.github.io',
  name: 'Alexandru Negru',
  email: 'alexandrunegru54@gmail.com',
  github: 'https://github.com/alexandru-negru',
  linkedin: 'https://www.linkedin.com/in/alexandru-negru-6431b5209',
};

/**
 * Form service that receives the messages.
 * With an empty `url`, the visitor's mail app opens with the message filled in.
 */
export const CONTACT_FORM = { url: '', key: '' };

export const PATHS: Record<Lang, string> = { ro: '/', en: '/en/' };

export const cvFile = (lang: string) => `cv/CV_Negru_Alexandru_${lang.toUpperCase()}.pdf`;
