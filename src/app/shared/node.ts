import { Component } from '@angular/core';

/** Un punct pe firul unei secțiuni: linia, punctul care coboară pe ea și conținutul. */
@Component({
  selector: 'article[app-node]',
  template: `
    <i class="seg"></i><i class="bead"></i><i class="dot"></i>
    <div class="body"><ng-content /></div>
  `,
})
export class Node {}
