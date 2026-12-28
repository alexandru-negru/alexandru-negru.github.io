import { mailtoLink } from './message';

describe('mailtoLink', () => {
  it('encodes the subject and the body', () => {
    const link = mailtoLink(
      { name: ' Ana & Ion ', email: 'ana@example.com', message: 'Salut?\nȘtiri', trap: '' },
      'Mesaj',
    );
    const url = new URL(link);
    expect(url.searchParams.get('subject')).toBe('Mesaj, Ana & Ion');
    expect(url.searchParams.get('body')).toBe('Salut?\nȘtiri\n\nAna & Ion\nana@example.com');
  });
});
