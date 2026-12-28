import { DOCUMENT, Directive, computed, inject, input } from '@angular/core';
import { PATHS } from '../site';
import { LANG } from './lang';

/** In-page link. Without a target it goes to the top of the page. */
@Directive({
  selector: 'a[jump]',
  host: { '[attr.href]': 'href()', '(click)': 'go($event)' },
})
export class Jump {
  readonly jump = input('');
  private readonly path = PATHS[inject(LANG)];
  private readonly document = inject(DOCUMENT);
  protected readonly href = computed(() => this.path + (this.jump() && '#' + this.jump()));

  protected go(event: MouseEvent): void {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const target = this.jump() && this.document.getElementById(this.jump());
    if (target) {
      target.scrollIntoView();
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
    } else {
      scrollTo({ top: 0 });
    }
    history.replaceState(history.state, '', this.href());
  }
}
