import { Component } from '@angular/core';
import { injectCv } from '../shared/lang';

/** The result is a range: 2 times faster (light bar) up to 5 times faster (solid bar). */
@Component({
  selector: 'figure[app-speed-chart]',
  template: `
    <figcaption>{{ text.caption }}</figcaption>
    <div class="row">
      <span>{{ text.before }}</span>
      <div class="track"><u style="width: 100%; background: var(--before)"></u></div>
    </div>
    <div class="row after">
      <span>{{ text.after }}</span>
      <div class="track">
        <u style="width: 50%; background: var(--work-soft)"></u>
        <u style="width: 20%; background: var(--work)"></u>
        <span>{{ text.result }}</span>
      </div>
    </div>
  `,
})
export class SpeedChart {
  protected readonly text = injectCv().chart;
}
