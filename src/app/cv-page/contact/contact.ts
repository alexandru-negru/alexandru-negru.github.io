import { Component } from '@angular/core';
import { Jump } from '../../shared/jump';
import { injectCv } from '../../shared/lang';
import { Node } from '../../shared/node';
import { SectionHead } from '../../shared/section-head';
import { SITE, cvFile } from '../../site';
import { Clock } from './clock';
import { ContactForm } from './contact-form';
import { CopyButton } from './copy-button';

@Component({
  selector: 'footer[app-contact]',
  imports: [Clock, ContactForm, CopyButton, Jump, Node, SectionHead],
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly cv = injectCv();
  protected readonly site = SITE;
  protected readonly profiles = [
    { name: 'LinkedIn', url: SITE.linkedin },
    { name: 'GitHub', url: SITE.github },
  ].map((profile) => ({ ...profile, label: profile.url.replace(/^https:\/\/(www\.)?/, '') }));
  protected readonly files = this.cv.contact.files.map((file) => ({
    ...file,
    url: cvFile(file.lang),
  }));
}
