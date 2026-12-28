import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Entry } from '../content/cv.model';
import { NOW } from '../core/build-year';
import { LANG, injectCv } from '../shared/lang';
import { PATHS } from '../site';
import { SpeedChart } from './speed-chart';

@Component({
  selector: 'article[app-entry]',
  imports: [RouterLink, SpeedChart],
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
        <p class="soc">
          @if (entry().page; as page) {
            <a [routerLink]="home + page">{{ actions.details }}</a>
          }
          <a [href]="link" target="_blank" rel="noopener">{{ actions.source }}</a>
        </p>
      }
    </div>
  `,
})
export class EntryNode {
  readonly entry = input.required<Entry>();
  protected readonly actions = injectCv().actions;
  protected readonly home = PATHS[inject(LANG)];
  private readonly thisYear = Math.floor(inject(NOW));
  protected readonly years = computed(() =>
    this.entry()
      .years.map((y) => y ?? this.thisYear)
      .join(),
  );
}
