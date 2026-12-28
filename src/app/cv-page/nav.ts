import { Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jump } from '../shared/jump';
import { LANG, injectCv } from '../shared/lang';
import { ThemeButton } from '../shared/theme-button';
import { LANGS, PATHS } from '../site';

@Component({
  selector: 'nav[app-nav]',
  imports: [Jump, RouterLink, ThemeButton],
  host: { '[class.stuck]': 'stuck()', '(window:scroll)': 'update()' },
  template: `
    <div class="w">
      <a jump="work">{{ nav.work }}</a>
      <a jump="projects" class="mid">{{ nav.projects }}</a>
      <a jump="skills" class="less">{{ nav.skills }}</a>
      <a jump="contact">{{ nav.contact }}</a>
      <div class="lang">
        @for (lang of langs; track lang.code) {
          <a
            [routerLink]="paths[lang.code]"
            [attr.hreflang]="lang.code"
            [attr.lang]="lang.code"
            [attr.aria-label]="lang.name"
            [attr.aria-current]="lang.code === current ? 'page' : null"
            >{{ lang.code.toUpperCase() }}</a
          >
        }
      </div>
      <button app-theme></button>
      <u></u>
    </div>
  `,
})
export class Nav {
  protected readonly nav = injectCv().nav;
  protected readonly current = inject(LANG);
  protected readonly langs = LANGS;
  protected readonly paths = PATHS;
  protected readonly stuck = signal(false);

  constructor() {
    // Wait a frame: after a language switch the scroll position is restored without a scroll event
    afterNextRender(() => requestAnimationFrame(() => this.update()));
  }

  protected update(): void {
    this.stuck.set(scrollY > 8);
  }
}
