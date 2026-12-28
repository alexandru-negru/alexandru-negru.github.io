import { Component, inject } from '@angular/core';
import { NOW } from '../core/build-year';
import { Jump } from '../shared/jump';
import { injectCv } from '../shared/lang';
import { FROM, LANES, Run, THESIS } from './timeline-data';

/** Axa 2017 – prezent. Pe ecrane înguste devine câte un rând pentru fiecare perioadă. */
@Component({
  selector: 'app-timeline',
  imports: [Jump],
  templateUrl: './timeline.html',
})
export class Timeline {
  protected readonly now = inject(NOW);
  protected readonly text = injectCv().timeline;
  protected readonly from = FROM;
  protected readonly to = Math.floor(this.now) + 1;
  protected readonly thesis = this.wide(THESIS);
  protected readonly years = Array.from({ length: this.to - FROM }, (_, i) => ({
    left: this.wide(FROM + i),
    label: FROM + i < this.to - 1 ? FROM + i : '',
  }));

  protected readonly lanes = LANES.map((lane) => {
    const runs = lane.runs.map((run) => this.view(run));
    return {
      id: lane.id,
      color: `var(--${lane.id})`,
      label: this.text.lanes[lane.id],
      dots: lane.dots.map((dot) => this.wide(dot)),
      runs,
      rows: [...runs].reverse(),
    };
  });

  /** Poziția pe axa mare, în procente */
  protected wide(year: number): number {
    return ((year - FROM) / (this.to - FROM)) * 100;
  }

  /** Poziția pe barele de telefon, care se termină în prezent */
  private narrow(year: number): number {
    return ((year - FROM) / (this.now - FROM)) * 100;
  }

  private view(run: Run) {
    const end = run.end ?? this.now;
    const label = this.text.runs[run.id];
    const comma = label.indexOf(',');
    const first = Math.floor(run.start);
    const last = run.end === null ? this.text.now : Math.floor(end);
    return {
      ...run,
      end,
      name: comma < 0 ? label : label.slice(0, comma),
      detail: comma < 0 ? '' : label.slice(comma),
      short: this.text.short[run.id] ?? label,
      period: first === last ? first : `${first} – ${last}`,
      left: this.wide(run.start),
      width: this.wide(end) - this.wide(run.start),
      narrowLeft: this.narrow(run.start),
      narrowWidth: this.narrow(end) - this.narrow(run.start),
    };
  }
}
