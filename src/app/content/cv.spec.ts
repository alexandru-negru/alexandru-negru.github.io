import { CVS } from './cv';
import { SKILLMAP } from './skillmap';

const shape = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
      : typeof value;

describe('CV content', () => {
  it.each(['en', 'ru'] as const)('has the same structure in Romanian and %s', (lang) => {
    const { skills: roSkills, languages: roLangs, ...ro } = CVS.ro;
    const { skills, languages, ...cv } = CVS[lang];
    expect(shape(cv)).toEqual(shape(ro));
    expect(skills.length).toBe(roSkills.length);
    expect(languages.length).toBe(roLangs.length);
    expect(shape(SKILLMAP[lang])).toEqual(shape(SKILLMAP.ro));
  });
});
