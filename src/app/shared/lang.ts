import { InjectionToken, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CVS } from '../content/cv';
import { Cv, Lang } from '../content/cv.model';

/** Limba paginii, luată din rută. Furnizată de CvPage pentru toate componentele ei. */
export const LANG = new InjectionToken<Lang>('LANG');

export const provideLang = () => ({
  provide: LANG,
  useFactory: (): Lang => inject(ActivatedRoute).snapshot.data['lang'],
});

export const injectCv = (): Cv => CVS[inject(LANG)];
