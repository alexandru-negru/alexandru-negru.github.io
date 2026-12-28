import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CVS } from '../content/cv';
import { Lang } from '../content/cv.model';
import { PATHS, SITE } from '../site';

/** Titlul, descrierea, adresele alternative și datele structurate ale fiecărei limbi. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  apply(lang: Lang): void {
    const { seo } = CVS[lang];
    const url = SITE.url + PATHS[lang];

    this.document.documentElement.lang = lang;
    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ name: 'author', content: SITE.name });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    const og = {
      type: 'profile',
      title: seo.title,
      description: seo.description,
      url,
      image: SITE.url + '/og.jpg',
      'image:width': '1200',
      'image:height': '630',
      'image:alt': SITE.name,
      site_name: SITE.name,
      locale: lang === 'ro' ? 'ro_RO' : 'en_US',
    };
    for (const [key, content] of Object.entries(og)) {
      this.meta.updateTag({ property: 'og:' + key, content });
    }

    this.link('canonical', '', url);
    this.link('alternate', 'ro', SITE.url + PATHS.ro);
    this.link('alternate', 'en', SITE.url + PATHS.en);
    this.link('alternate', 'x-default', SITE.url + PATHS.ro);
    this.structuredData(lang, url);
  }

  private link(rel: string, hreflang: string, href: string): void {
    const selector = `link[rel="${rel}"]` + (hreflang && `[hreflang="${hreflang}"]`);
    let link = this.document.head.querySelector<HTMLLinkElement>(selector);
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', rel);
      if (hreflang) link.setAttribute('hreflang', hreflang);
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', href);
  }

  private structuredData(lang: Lang, url: string): void {
    const cv = CVS[lang];
    const data = {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      url,
      inLanguage: lang,
      mainEntity: {
        '@type': 'Person',
        '@id': SITE.url + '/#person',
        name: SITE.name,
        alternateName: 'Negru Alexandru',
        jobTitle: cv.role,
        description: cv.seo.description,
        url: SITE.url + '/',
        image: SITE.url + '/poza.jpg',
        address: { '@type': 'PostalAddress', addressLocality: 'Chișinău', addressCountry: 'MD' },
        worksFor: { '@type': 'Organization', name: cv.jobs[0].org },
        alumniOf: cv.education.map((e) => ({
          '@type': 'EducationalOrganization',
          name: e.summary[0],
        })),
        knowsAbout: [
          'C#',
          '.NET',
          'ASP.NET Core',
          'Angular',
          'TypeScript',
          'PostgreSQL',
          'Oracle SQL',
        ],
        sameAs: [SITE.linkedin, SITE.github],
      },
    };
    let script = this.document.getElementById('structured-data');
    if (!script) {
      script = this.document.createElement('script');
      script.id = 'structured-data';
      script.setAttribute('type', 'application/ld+json');
      this.document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }
}
