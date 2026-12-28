import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Seo } from './seo';

describe('Seo', () => {
  it('replaces the tags when the language changes, without duplicates', () => {
    const document = TestBed.inject(DOCUMENT);
    const seo = TestBed.inject(Seo);
    const canonical = () => document.querySelector('link[rel=canonical]')?.getAttribute('href');

    seo.apply('ro');
    expect(document.documentElement.lang).toBe('ro');
    expect(canonical()).toBe('https://alexandru-negru.github.io/');

    seo.apply('en');
    expect(document.documentElement.lang).toBe('en');
    expect(canonical()).toBe('https://alexandru-negru.github.io/en/');
    expect(document.title).toContain('.NET and Angular');
    expect(document.querySelectorAll('link[rel=alternate]').length).toBe(4);
    expect(document.querySelectorAll('meta[property="og:locale"]').length).toBe(1);
    expect(document.querySelectorAll('meta[property="og:locale:alternate"]').length).toBe(2);
    expect(document.querySelectorAll('meta[name=description]').length).toBe(1);

    const data = document.querySelectorAll('script[type="application/ld+json"]');
    expect(data.length).toBe(1);
    const graph: { '@type': string; '@id': string; mainEntity?: { '@id': string } }[] = JSON.parse(
      data[0].textContent!,
    )['@graph'];
    const node = (type: string) => graph.find((item) => item['@type'] === type)!;
    expect(node('ProfilePage')['@id']).toBe('https://alexandru-negru.github.io/en/');
    expect(node('ProfilePage').mainEntity!['@id']).toBe(node('Person')['@id']);
  });

  it('keeps the CV viewer out of search results and restores the page tags afterwards', () => {
    const document = TestBed.inject(DOCUMENT);
    const seo = TestBed.inject(Seo);
    const robots = () => document.querySelector('meta[name=robots]')?.getAttribute('content');

    seo.apply('ru', 'cv');
    expect(robots()).toContain('noindex');
    expect(document.querySelector('link[rel=canonical]')?.getAttribute('href')).toBe(
      'https://alexandru-negru.github.io/ru/cv/',
    );
    expect(document.getElementById('structured-data')).toBeNull();

    seo.apply('ru');
    expect(robots()).not.toContain('noindex');
    expect(document.getElementById('structured-data')).not.toBeNull();
  });

  it('gives the project page its own address, title and data in every language', () => {
    const document = TestBed.inject(DOCUMENT);
    TestBed.inject(Seo).apply('en', 'skillmap');
    const href = (selector: string) => document.querySelector(selector)?.getAttribute('href');

    expect(document.title).toContain('SkillMap');
    expect(href('link[rel=canonical]')).toBe('https://alexandru-negru.github.io/en/skillmap/');
    expect(href('link[hreflang=ro]')).toBe('https://alexandru-negru.github.io/skillmap/');
    expect(document.getElementById('structured-data')?.textContent).toContain('SoftwareSourceCode');
  });
});
