import { DOCUMENT, Injectable, inject } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

/**
 * Pornește animațiile paginii. GSAP se încarcă doar în browser și doar
 * dacă vizitatorul nu a cerut mișcare redusă.
 */
@Injectable({ providedIn: 'root' })
export class PageMotion {
  private readonly document = inject(DOCUMENT);
  private cleanup?: () => void;
  private intro = true;
  private run = 0;
  private scroll = 0;

  constructor() {
    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) this.scroll = scrollY;
    });
  }

  async start(host: HTMLElement, nowLabel: string): Promise<void> {
    // La schimbarea limbii pagina rămâne unde era
    if (this.scroll) scrollTo({ top: this.scroll, behavior: 'instant' });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = ++this.run;
    try {
      const [{ animatePage }] = await Promise.all([
        import('./animate-page'),
        this.intro ? this.fonts() : undefined,
      ]);
      if (run !== this.run) return; // între timp s-a schimbat limba
      this.cleanup = animatePage(host, nowLabel, this.intro);
      this.intro = false;
    } finally {
      this.document.documentElement.classList.remove('intro-wait');
    }
  }

  stop(): void {
    this.run++;
    this.cleanup?.();
    this.cleanup = undefined;
  }

  /** Literele se animă după ce fontul e gata, dar nu se așteaptă mai mult de 1,2 secunde. */
  private fonts(): Promise<unknown> {
    const load = (weight: number) =>
      this.document.fonts.load(`${weight} 16px "IBM Plex Sans"`, 'aș');
    return Promise.race([
      Promise.all([load(400), load(500)]).catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ]);
  }
}
