import { CV_EN } from './cv.en';
import { Cv, Lang } from './cv.model';
import { CV_RO } from './cv.ro';
import { CV_RU } from './cv.ru';

export const CVS: Record<Lang, Cv> = { ro: CV_RO, en: CV_EN, ru: CV_RU };
