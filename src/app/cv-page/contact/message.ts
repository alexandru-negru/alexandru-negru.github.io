import { Injectable, signal } from '@angular/core';
import { CONTACT_FORM, SITE } from '../../site';

export interface Message {
  name: string;
  email: string;
  message: string;
  /** Câmp ascuns, completat doar de roboți */
  trap: string;
}

export const EMPTY: Message = { name: '', email: '', message: '', trap: '' };

export function mailtoLink(message: Message, subject: string): string {
  const title = `${subject}, ${message.name.trim()}`;
  const body = `${message.message.trim()}\n\n${message.name.trim()}\n${message.email.trim()}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
}

/** Mesajul în lucru rămâne aici, ca să nu se piardă la schimbarea limbii. */
@Injectable({ providedIn: 'root' })
export class Messages {
  readonly draft = signal<Message>(EMPTY);

  async send(message: Message, subject: string): Promise<boolean> {
    const data = new FormData();
    data.append('name', message.name.trim());
    data.append('email', message.email.trim());
    data.append('message', message.message.trim());
    data.append('subject', subject);
    if (CONTACT_FORM.key) data.append('access_key', CONTACT_FORM.key);
    try {
      const response = await fetch(CONTACT_FORM.url, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      return response.ok;
    } catch {
      return false;
    }
  }
}
