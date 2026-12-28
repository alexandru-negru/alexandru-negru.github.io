import { Component, inject } from '@angular/core';
import { Theme } from '../core/theme';
import { injectCv } from './lang';

/** Both icons are in the HTML; CSS shows the one for the theme you would switch to. */
@Component({
  selector: 'button[app-theme]',
  host: {
    type: 'button',
    class: 'theme',
    '[attr.aria-label]': 'label',
    '[title]': 'label',
    '(click)': 'theme.toggle()',
  },
  template: `
    <svg class="sun" viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="3.5" />
      <path
        d="M10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6 16 16M16 4l-1.4 1.4M5.4 14.6 4 16"
      />
    </svg>
    <svg class="moon" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z" />
    </svg>
  `,
})
export class ThemeButton {
  protected readonly theme = inject(Theme);
  protected readonly label = injectCv().actions.theme;
}
