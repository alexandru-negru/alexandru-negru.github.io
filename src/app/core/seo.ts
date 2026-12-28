import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CVS } from '../content/cv';
import { Lang } from '../content/cv.model';
import { PATHS, SITE } from '../site';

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
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    const og = {
      type: 'profile',
      title: seo.title,
      description: seo.description,
      url,
      image: SITE.url + '/og.jpg',
      'image:width': '1200',
      'image:height': '630',
      'image:type': 'image/jpeg',
      'image:alt': `${SITE.name}, ${CVS[lang].role}`,
      site_name: SITE.name,
      locale: lang === 'ro' ? 'ro_RO' : 'en_US',
      'locale:alternate': lang === 'ro' ? 'en_US' : 'ro_RO',
    };
    for (const [key, content] of Object.entries(og)) {
      this.meta.updateTag({ property: 'og:' + key, content });
    }

    this.meta.updateTag({ property: 'profile:first_name', content: 'Alexandru' });
    this.meta.updateTag({ property: 'profile:last_name', content: 'Negru' });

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
    const person = {
      '@type': 'Person',
      '@id': SITE.url + '/#person',
      name: SITE.name,
      givenName: 'Alexandru',
      familyName: 'Negru',
      alternateName: 'Negru Alexandru',
      jobTitle: cv.role,
      description: cv.profile,
      url: SITE.url + '/',
      image: SITE.url + '/poza.jpg',
      address: { '@type': 'PostalAddress', addressLocality: 'Chișinău', addressCountry: 'MD' },
      worksFor: { '@type': 'Organization', name: cv.jobs[0].org },
      alumniOf: cv.education.map((e) => ({
        '@type': 'EducationalOrganization',
        name: e.summary[0],
      })),
      knowsAbout: cv.skills.flatMap((row) => row.items),
      knowsLanguage: ['ro', 'ru', 'en'],
      sameAs: [SITE.linkedin, SITE.github],
    };
    const website = {
      '@type': 'WebSite',
      '@id': SITE.url + '/#website',
      name: SITE.name,
      url: SITE.url + '/',
      inLanguage: ['ro', 'en'],
      publisher: { '@id': person['@id'] },
    };
    const page = {
      '@type': 'ProfilePage',
      '@id': url,
      url,
      name: cv.seo.title,
      description: cv.seo.description,
      inLanguage: lang,
      isPartOf: { '@id': website['@id'] },
      mainEntity: { '@id': person['@id'] },
    };
    const data = { '@context': 'https://schema.org', '@graph': [page, website, person] };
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
