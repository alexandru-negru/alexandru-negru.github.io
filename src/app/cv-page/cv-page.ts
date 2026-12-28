import { Component, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';
import { NOW } from '../core/build-year';
import { Seo } from '../core/seo';
import { PageMotion } from '../motion/page-motion';
import { LANG, injectCv, provideLang } from '../shared/lang';
import { Rows } from '../shared/rows';
import { SectionHead } from '../shared/section-head';
import { Contact } from './contact/contact';
import { EntryNode } from './entry-node';
import { Hero } from './hero';
import { Nav } from './nav';
import { Timeline } from './timeline';

@Component({
  selector: 'app-cv-page',
  imports: [Contact, EntryNode, Hero, Nav, Rows, SectionHead, Timeline],
  providers: [provideLang()],
  templateUrl: './cv-page.html',
})
export class CvPage {
  protected readonly cv = injectCv();
  protected readonly year = Math.floor(inject(NOW));

  constructor() {
    inject(Seo).apply(inject(LANG));

    const motion = inject(PageMotion);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    afterNextRender(() => motion.start(host, this.cv.timeline.now));
    inject(DestroyRef).onDestroy(() => motion.stop());
  }
}
