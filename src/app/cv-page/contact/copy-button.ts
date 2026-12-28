import { Component, DOCUMENT, inject, input, signal } from '@angular/core';
import { injectCv } from '../../shared/lang';

@Component({
  selector: 'button[app-copy]',
  host: { '(click)': 'copy()' },
  template: `{{ copied() ? actions.copied : actions.copy }}`,
})
export class CopyButton {
  readonly text = input.required<string>();
  protected readonly actions = injectCv().actions;
  protected readonly copied = signal(false);
  private readonly document = inject(DOCUMENT);
  private timer?: ReturnType<typeof setTimeout>;

  protected async copy(): Promise<void> {
    this.copied.set(await this.write());
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.copied.set(false), 2200);
  }

  private async write(): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(this.text());
      return true;
    } catch {
      // Fără acces la clipboard: copiere dintr-un câmp ascuns
      const focused = this.document.activeElement as HTMLElement | null;
      const field = this.document.createElement('textarea');
      field.className = 'gol';
      field.value = this.text();
      focused?.after(field);
      field.select();
      const done = this.document.execCommand('copy');
      field.remove();
      focused?.focus({ preventScroll: true });
      return done;
    }
  }
}
