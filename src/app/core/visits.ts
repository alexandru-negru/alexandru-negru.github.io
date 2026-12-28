import { DOCUMENT, Injectable, afterNextRender, inject } from '@angular/core';
import { SITE, VISITS } from '../site';

type Tracker = { track(name: string, data?: Record<string, string>): void };

/** Visit statistics in Umami: page views come from its script, the other events from here. */
@Injectable({ providedIn: 'root' })
export class Visits {
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => {
      if (VISITS.id && location.origin === SITE.url) this.load();
      this.document.addEventListener('click', (event) => this.onClick(event));
    });
  }

  event(name: string, data?: Record<string, string>): void {
    (window as { umami?: Tracker }).umami?.track(name, data);
  }

  private load(): void {
    const script = this.document.createElement('script');
    script.src = VISITS.script;
    script.defer = true;
    script.dataset['websiteId'] = VISITS.id;
    script.dataset['excludeHash'] = 'true';
    this.document.head.append(script);
  }

  private onClick(event: Event): void {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!link) return;
    if (link.pathname.endsWith('.pdf')) {
      this.event('CV download', { file: link.pathname.split('/').pop()! });
    } else if (link.protocol === 'mailto:') {
      this.event('Email link');
    } else if (link.origin !== location.origin) {
      this.event('Link', { to: link.hostname.replace('www.', '') });
    }
  }
}
