import { Routes } from '@angular/router';
import { CvFile } from './cv-file/cv-file';
import { CvPage } from './cv-page/cv-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: CvPage, data: { lang: 'ro' } },
  { path: 'en', component: CvPage, data: { lang: 'en' } },
  { path: 'ru', component: CvPage, data: { lang: 'ru' } },
  { path: 'cv', component: CvFile, data: { lang: 'ro' } },
  { path: 'en/cv', component: CvFile, data: { lang: 'en' } },
  { path: 'ru/cv', component: CvFile, data: { lang: 'ru' } },
];
