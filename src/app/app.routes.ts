import { Routes } from '@angular/router';
import { CvPage } from './cv-page/cv-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: CvPage, data: { lang: 'ro' } },
  { path: 'en', component: CvPage, data: { lang: 'en' } },
  { path: 'ru', component: CvPage, data: { lang: 'ru' } },
];
