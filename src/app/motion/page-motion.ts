import { DOCUMENT, Injectable, inject } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

/**
 * Loads GSAP on demand, only in the browser and only if the visitor
 * has not asked for reduced motion.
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
    // Keep the scroll position across a language switch
    if (this.scroll) scrollTo({ top: this.scroll, behavior: 'instant' });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const run = ++this.run;
    try {
      const [{ animatePage }] = await Promise.all([
        import('./animate-page'),
        this.intro ? this.fonts() : undefined,
      ]);
      if (run !== this.run) return; // the language changed while loading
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

  /** Letters are animated once the font is ready, waiting 1.2 seconds at most. */
  private fonts(): Promise<unknown> {
    const load = (weight: number) =>
      this.document.fonts.load(
        `${weight} 16px "Sofia Sans Semi Condensed Variable"`,
        this.document.title,
      );
    return Promise.race([
      Promise.all([load(400), load(500)]).catch(() => undefined),
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ]);
  }
}
