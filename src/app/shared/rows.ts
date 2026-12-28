import { Component, input } from '@angular/core';
import { Row } from '../content/cv.model';

@Component({
  selector: 'dl[app-rows]',
  template: `
    @for (row of rows(); track row.term) {
      <div>
        <dt>{{ row.term }}</dt>
        <dd>
          @for (item of row.items; track item) {
            <span>{{ item }}{{ $last ? '' : ',' }}</span
            >&ngsp;
          }
        </dd>
      </div>
    }
  `,
})
export class Rows {
  readonly rows = input.required<Row[]>();
}
