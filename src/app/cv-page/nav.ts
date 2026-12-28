import { Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jump } from '../shared/jump';
import { LANG, injectCv } from '../shared/lang';

@Component({
  selector: 'nav[app-nav]',
  imports: [Jump, RouterLink],
  host: { '[class.stuck]': 'stuck()', '(window:scroll)': 'update()' },
  template: `
    <div class="w">
      <a jump="work">{{ nav.work }}</a>
      <a jump="projects">{{ nav.projects }}</a>
      <a jump="skills" class="less">{{ nav.skills }}</a>
      <a jump="contact">{{ nav.contact }}</a>
      <a
        class="lang"
        [routerLink]="other.path"
        [attr.hreflang]="other.lang"
        [attr.lang]="other.lang"
        [attr.aria-label]="other.name"
      >
        <span>{{ other.name }}</span><abbr>{{ other.lang.toUpperCase() }}</abbr>
      </a>
      <u></u>
    </div>
  `,
})
export class Nav {
  protected readonly nav = injectCv().nav;
  protected readonly other =
    inject(LANG) === 'ro'
      ? { lang: 'en', name: 'English', path: '/en' }
      : { lang: 'ro', name: 'Română', path: '/' };
  protected readonly stuck = signal(false);

  constructor() {
    afterNextRender(() => this.update());
  }

  protected update(): void {
    this.stuck.set(scrollY > 8);
  }
}
