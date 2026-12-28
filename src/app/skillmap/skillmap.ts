import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SKILLMAP } from '../content/skillmap';
import { Seo } from '../core/seo';
import { LANG, injectCv, provideLang } from '../shared/lang';
import { ThemeButton } from '../shared/theme-button';
import { LANGS, PATHS, SITE } from '../site';

@Component({
  selector: 'app-skillmap',
  imports: [RouterLink, ThemeButton],
  providers: [provideLang()],
  templateUrl: './skillmap.html',
})
export class SkillMap {
  protected readonly lang = inject(LANG);
  protected readonly cv = injectCv();
  protected readonly page = SKILLMAP[this.lang];
  protected readonly home = PATHS[this.lang];
  protected readonly langs = LANGS.map((lang) => ({
    ...lang,
    path: PATHS[lang.code] + 'skillmap/',
  }));
  protected readonly source = SITE.github + '/skillmap-server';
  protected readonly email = 'mailto:' + SITE.email;

  constructor() {
    inject(Seo).apply(this.lang, 'skillmap');
  }
}
