import { Lang } from './content/cv.model';

export const SITE = {
  url: 'https://alexandru-negru.github.io',
  name: 'Alexandru Negru',
  email: 'alexandrunegru54@gmail.com',
  github: 'https://github.com/alexandru-negru',
  linkedin: 'https://www.linkedin.com/in/alexandru-negru-6431b5209',
};

/**
 * Web3Forms delivers the messages by email. The access key is public by design.
 * With an empty `url`, the visitor's mail app opens with the message filled in.
 */
export const CONTACT_FORM = {
  url: 'https://api.web3forms.com/submit',
  key: '20a853bd-5dfd-454b-85ff-43f26c197945',
};

/** Umami Cloud. The website id is public by design; nothing is loaded while it is empty. */
export const VISITS = {
  script: 'https://cloud.umami.is/script.js',
  id: 'bd9b9fda-6877-49b9-893e-be69a3218715',
};

export const PATHS: Record<Lang, string> = { ro: '/', en: '/en/', ru: '/ru/' };

export const LANGS: { code: Lang; name: string; locale: string }[] = [
  { code: 'ro', name: 'Română', locale: 'ro_RO' },
  { code: 'en', name: 'English', locale: 'en_US' },
  { code: 'ru', name: 'Русский', locale: 'ru_RU' },
];

export const cvFile = (lang: string) => `cv/CV_Negru_Alexandru_${lang.toUpperCase()}.pdf`;
