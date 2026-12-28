import { Component, input } from '@angular/core';

/** Titlul unei secțiuni, cu anul care se rotește în timpul citirii. */
@Component({
  selector: 'app-section-head',
  host: { class: 'side' },
  template: `
    <h2>
      <span class="m"
        ><span>{{ heading() }}</span></span
      >
    </h2>
    @if (year(); as value) {
      <div class="year" [attr.data-v]="value" aria-hidden="true">
        @for (place of [0, 1, 2, 3]; track place) {
          <span
            ><i>
              @for (digit of digits; track digit) {
                <b>{{ digit }}</b>
              }
            </i></span
          >
        }
      </div>
    }
    <ng-content />
  `,
})
export class SectionHead {
  readonly heading = input.required<string>();
  readonly year = input<number>();
  protected readonly digits = [...'0123456789'];
}
