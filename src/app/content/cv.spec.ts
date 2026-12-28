import { CVS } from './cv';

/** Structura unui obiect, fără texte: aceleași chei și același număr de elemente. */
const shape = (value: unknown): unknown =>
  Array.isArray(value)
    ? value.map(shape)
    : value && typeof value === 'object'
      ? Object.fromEntries(Object.entries(value).map(([key, item]) => [key, shape(item)]))
      : typeof value;

describe('CV content', () => {
  it('has the same structure in Romanian and English', () => {
    const { skills: roSkills, languages: roLangs, ...ro } = CVS.ro;
    const { skills: enSkills, languages: enLangs, ...en } = CVS.en;
    expect(shape(en)).toEqual(shape(ro));
    expect(enSkills.length).toBe(roSkills.length);
    expect(enLangs.length).toBe(roLangs.length);
  });
});
