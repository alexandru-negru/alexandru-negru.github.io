import { InjectionToken, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CVS } from '../content/cv';
import { Cv, Lang } from '../content/cv.model';

/** Page language, read from the route and provided by CvPage to all its components. */
export const LANG = new InjectionToken<Lang>('LANG');

export const provideLang = () => ({
  provide: LANG,
  useFactory: (): Lang => inject(ActivatedRoute).snapshot.data['lang'],
});

export const injectCv = (): Cv => CVS[inject(LANG)];
