import { Component, computed, inject, input } from '@angular/core';
import { Entry } from '../content/cv.model';
import { NOW } from '../core/build-year';
import { injectCv } from '../shared/lang';
import { SpeedChart } from './speed-chart';

/** Un loc de muncă, un proiect sau o instituție de studii. */
@Component({
  selector: 'article[app-entry]',
  imports: [SpeedChart],
  host: { '[attr.id]': 'entry().id', '[attr.data-y]': 'years()' },
  template: `
    <i class="seg"></i><i class="bead"></i><i class="dot"></i>
    <div class="body">
      <div class="head">
        <h3>{{ entry().title }}</h3>
        <time>
          @for (part of entry().period; track $index) {
            @if (!$first) {
              –
            }
            <span>{{ part }}</span>
          }
        </time>
      </div>
      @if (entry().org) {
        <p class="org">{{ entry().org }}</p>
      }
      @for (text of entry().summary; track text) {
        <p>{{ text }}</p>
      }
      @if (entry().points.length) {
        <ul>
          @for (point of entry().points; track point) {
            <li>{{ point }}</li>
          }
        </ul>
      }
      @if (entry().chart) {
        <figure app-speed-chart class="oracle"></figure>
      }
      @if (entry().tech.length) {
        <p class="tech">{{ entry().tech.join(', ') }}</p>
      }
      @if (entry().link; as link) {
        <p>
          <a [href]="link" target="_blank" rel="noopener">{{ source }}</a>
        </p>
      }
    </div>
  `,
})
export class EntryNode {
  readonly entry = input.required<Entry>();
  protected readonly source = injectCv().actions.source;
  private readonly thisYear = Math.floor(inject(NOW));
  protected readonly years = computed(() =>
    this.entry()
      .years.map((y) => y ?? this.thisYear)
      .join(),
  );
}
