import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LANG, injectCv } from '../shared/lang';
import { PATHS, SITE } from '../site';

@Component({
  selector: 'header[app-hero]',
  imports: [RouterLink],
  template: `
    <div class="name">
      <p class="free">{{ cv.availability }}</p>
      <h1>
        <span class="m" data-split><span>Alexandru</span></span
        >&ngsp;<span class="m" data-split><span>Negru</span></span>
      </h1>
    </div>
    <figure class="pic">
      <picture>
        <source media="(max-width:860px)" srcset="poza-mica.jpg" width="480" height="600" />
        <img
          src="poza.jpg"
          width="840"
          height="1050"
          [alt]="site.name + ', ' + cv.role"
          fetchpriority="high"
        />
      </picture>
    </figure>
    <div class="txt">
      <p class="say">{{ cv.tagline }}</p>
      <p>{{ cv.profile }}</p>
      <div class="go">
        <a class="main" [href]="'mailto:' + site.email" target="_blank" rel="noopener">{{
          cv.actions.email
        }}</a>
        <a class="pdf" [routerLink]="cvPath">{{ cv.actions.view }}</a>
        <span class="soc">
          <a [href]="site.linkedin" target="_blank" rel="noopener me">LinkedIn</a>
          <a [href]="site.github" target="_blank" rel="noopener me">GitHub</a>
        </span>
      </div>
    </div>
  `,
})
export class Hero {
  protected readonly cv = injectCv();
  protected readonly site = SITE;
  protected readonly cvPath = PATHS[inject(LANG)] + 'cv/';
}
