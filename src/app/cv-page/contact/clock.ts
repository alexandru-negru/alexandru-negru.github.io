import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/** Ora din Chișinău. Cifrele se rotesc la valoarea corectă când ceasul ajunge pe ecran. */
@Component({
  selector: 'div[app-clock]',
  host: { '[attr.aria-label]': 'time()' },
  template: `
    @for (place of [0, 1, 2, 3]; track place) {
      @if (place === 2) {
        <em>:</em>
      }
      <span
        ><i
          [style.transform]="'translateY(' + -10 * digit(place) + '%)'"
          [style.transition-delay.s]="(3 - place) * 0.06"
        >
          @for (n of digits; track n) {
            <b>{{ n }}</b>
          }
        </i></span
      >
    }
  `,
})
export class Clock {
  protected readonly digits = [...'0123456789'];
  protected readonly time = signal<string | null>(null);

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    const format = new Intl.DateTimeFormat('ro', {
      timeZone: 'Europe/Chisinau',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    });
    const tick = () => this.time.set(format.format(new Date()));

    afterNextRender(() => {
      let timer: ReturnType<typeof setInterval> | undefined;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        tick();
        timer = setInterval(tick, 2000);
      });
      observer.observe(host);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        clearInterval(timer);
      });
    });
  }

  protected digit(place: number): number {
    return Number(this.time()?.replace(/\D/g, '')[place] ?? 0);
  }
}
