import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Jump } from '../../shared/jump';
import { LANG, injectCv } from '../../shared/lang';
import { Node } from '../../shared/node';
import { SectionHead } from '../../shared/section-head';
import { PATHS, SITE } from '../../site';
import { Clock } from './clock';
import { ContactForm } from './contact-form';
import { CopyButton } from './copy-button';
import { ICONS } from './icons';

@Component({
  selector: 'footer[app-contact]',
  imports: [Clock, ContactForm, CopyButton, Jump, Node, RouterLink, SectionHead],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly cv = injectCv();
  protected readonly site = SITE;
  protected readonly profiles = [
    { name: 'LinkedIn', url: SITE.linkedin, icon: ICONS.linkedin },
    { name: 'GitHub', url: SITE.github, icon: ICONS.github },
  ];
  protected readonly cvPath = PATHS[inject(LANG)] + 'cv/';
  protected readonly cvIcon = ICONS.file;
}
