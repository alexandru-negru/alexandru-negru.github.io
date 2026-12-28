import { Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { Seo } from '../core/seo';
import { LANG, injectCv, provideLang } from '../shared/lang';
import { ThemeButton } from '../shared/theme-button';
import { PATHS, SITE, cvFile } from '../site';

@Component({
  selector: 'app-cv-file',
  imports: [RouterLink, ThemeButton],
  providers: [provideLang()],
  template: `
    <header class="w">
      <a class="back" [routerLink]="home">{{ text.back }}</a>
      <h1>{{ site.name }}, CV</h1>
      <div class="lang">
        @for (option of options; track option.code) {
          <button
            type="button"
            [attr.lang]="option.code"
            [attr.aria-label]="option.name"
            [attr.aria-pressed]="option.code === selected()"
            (click)="selected.set(option.code)"
          >
            {{ option.code.toUpperCase() }}
          </button>
        }
      </div>
      <button app-theme></button>
      <a class="get" [href]="file()" download>{{ download }}</a>
    </header>
    <main class="w">
      @if (inline()) {
        <!-- A new iframe per file, so switching files adds no browser history entries -->
        @for (url of [file()]; track url) {
          <iframe [src]="trusted(url)" [title]="site.name + ', CV'"></iframe>
        }
      } @else if (inline() === false) {
        <p>{{ text.noViewer }}</p>
        <a class="get" [href]="file()" target="_blank" rel="noopener">{{ text.open }}</a>
      }
    </main>
  `,
})
export class CvFile {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly lang = inject(LANG);
  private readonly cv = injectCv();
  protected readonly text = this.cv.viewer;
  protected readonly download = this.cv.actions.download;
  protected readonly site = SITE;
  protected readonly home = PATHS[this.lang];
  protected readonly options = [
    { code: 'ro', name: 'Română' },
    { code: 'en', name: 'English' },
  ] as const;
  protected readonly selected = signal(this.cv.cvLang);
  protected readonly file = computed(() => cvFile(this.selected()));
  /** Whether the browser can show a PDF inside the page; unknown until it runs in the browser */
  protected readonly inline = signal<boolean | null>(null);

  constructor() {
    inject(Seo).apply(this.lang, 'cv');
    afterNextRender(() => this.inline.set(navigator.pdfViewerEnabled));
  }

  protected trusted(url: string) {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url + '#view=FitH&navpanes=0');
  }
}
