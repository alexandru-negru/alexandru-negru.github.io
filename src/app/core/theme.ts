import { DOCUMENT, Injectable, afterNextRender, inject } from '@angular/core';

/** The inline script in index.html sets the first theme before the page is painted. */
@Injectable({ providedIn: 'root' })
export class Theme {
  private readonly document = inject(DOCUMENT);
  private readonly root = this.document.documentElement;

  constructor() {
    afterNextRender(() => {
      const system = matchMedia('(prefers-color-scheme: light)');
      system.addEventListener('change', () => {
        if (!this.saved()) this.show(this.system());
      });
    });
  }

  toggle(): void {
    const theme = this.root.dataset['theme'] === 'light' ? 'dark' : 'light';
    this.show(theme);
    try {
      // Choosing the system theme again goes back to following the system
      if (theme === this.system()) localStorage.removeItem('theme');
      else localStorage.setItem('theme', theme);
    } catch {
      // Storage blocked: the choice lasts until the page is closed
    }
  }

  private system(): string {
    return matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  private saved(): string | null {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }

  private show(theme: string): void {
    this.root.dataset['theme'] = theme;
    this.document
      .querySelector('meta[name=theme-color]')
      ?.setAttribute('content', getComputedStyle(this.root).getPropertyValue('--bg').trim());
  }
}
