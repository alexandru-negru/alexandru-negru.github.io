import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { CVS } from '../content/cv';
import { Lang } from '../content/cv.model';
import { SKILLMAP } from '../content/skillmap';
import { LANGS, PATHS, SITE } from '../site';

const FOLDERS = { home: '', cv: 'cv/', skillmap: 'skillmap/' };

@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  apply(lang: Lang, page: keyof typeof FOLDERS = 'home'): void {
    const isCv = page === 'cv';
    const { description, ...seo } = page === 'skillmap' ? SKILLMAP[lang].seo : CVS[lang].seo;
    const title = isCv ? `${SITE.name}, CV` : seo.title;
    const address = (code: Lang) => SITE.url + PATHS[code] + FOLDERS[page];
    const url = address(lang);

    this.document.documentElement.lang = lang;
    this.title.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'author', content: SITE.name });
    this.meta.updateTag({
      name: 'robots',
      content: isCv ? 'noindex, follow' : 'index, follow, max-image-preview:large',
    });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    const og = {
      type: page === 'home' ? 'profile' : 'website',
      title,
      description,
      url,
      image: SITE.url + '/og.jpg',
      'image:width': '1200',
      'image:height': '630',
      'image:type': 'image/jpeg',
      'image:alt': `${SITE.name}, ${CVS[lang].role}`,
      site_name: SITE.name,
    };
    for (const [key, content] of Object.entries(og)) {
      this.meta.updateTag({ property: 'og:' + key, content });
    }

    this.document.querySelectorAll('meta[property^="og:locale"]').forEach((tag) => tag.remove());
    for (const { code, locale } of LANGS) {
      const property = code === lang ? 'og:locale' : 'og:locale:alternate';
      this.meta.addTag({ property, content: locale }, true);
    }
    this.meta.updateTag({ property: 'profile:first_name', content: 'Alexandru' });
    this.meta.updateTag({ property: 'profile:last_name', content: 'Negru' });

    this.link('canonical', '', url);
    for (const { code } of LANGS) this.link('alternate', code, address(code));
    this.link('alternate', 'x-default', address('ro'));
    if (isCv) this.document.getElementById('structured-data')?.remove();
    else
      this.structuredData(page === 'skillmap' ? this.project(lang, url) : this.profile(lang, url));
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

  private project(lang: Lang, url: string): object[] {
    const { title, description } = SKILLMAP[lang].seo;
    const author = { '@type': 'Person', '@id': SITE.url + '/#person', name: SITE.name };
    const code = {
      '@type': 'SoftwareSourceCode',
      name: 'SkillMap',
      description: SKILLMAP[lang].lead,
      codeRepository: SITE.github + '/skillmap-server',
      programmingLanguage: ['C#', 'TypeScript'],
      dateCreated: '2025',
      author: { '@id': author['@id'] },
    };
    return [
      {
        '@type': 'WebPage',
        '@id': url,
        url,
        name: title,
        description,
        inLanguage: lang,
        mainEntity: code,
      },
      { ...author, url: SITE.url + '/', sameAs: [SITE.linkedin, SITE.github] },
    ];
  }

  private profile(lang: Lang, url: string): object[] {
    const cv = CVS[lang];
    const person = {
      '@type': 'Person',
      '@id': SITE.url + '/#person',
      name: SITE.name,
      givenName: 'Alexandru',
      familyName: 'Negru',
      alternateName: ['Negru Alexandru', 'Александру Негру'],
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
      inLanguage: LANGS.map(({ code }) => code),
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
    return [page, website, person];
  }

  private structuredData(graph: object[]): void {
    const data = { '@context': 'https://schema.org', '@graph': graph };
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
