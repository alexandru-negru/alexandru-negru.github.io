import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Visits } from './core/visits';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <div id="fond" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <router-outlet />
  `,
})
export class App {
  constructor() {
    inject(Visits);
  }
}
