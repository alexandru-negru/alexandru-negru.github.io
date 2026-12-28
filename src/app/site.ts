import { Lang } from './content/cv.model';

export const SITE = {
  url: 'https://alexandrunegru54.github.io',
  name: 'Alexandru Negru',
  email: 'alexandrunegru54@gmail.com',
  github: 'https://github.com/alexandrunegru54',
  linkedin: 'https://www.linkedin.com/in/alexandru-negru-6431b5209',
};

/**
 * Serviciul care primește mesajele din formular.
 * Cu `url` gol se deschide aplicația de email a vizitatorului, cu mesajul completat.
 */
export const CONTACT_FORM = { url: '', key: '' };

export const PATHS: Record<Lang, string> = { ro: '/', en: '/en/' };

export const cvFile = (lang: string) => `cv/CV_Negru_Alexandru_${lang.toUpperCase()}.pdf`;
