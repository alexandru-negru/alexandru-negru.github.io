import { Component, DOCUMENT, inject, signal } from '@angular/core';
import { Visits } from '../../core/visits';
import { injectCv } from '../../shared/lang';
import { CONTACT_FORM } from '../../site';
import { EMPTY, Message, Messages, mailtoLink } from './message';

type Status = 'idle' | 'sending' | 'sent' | 'openedMailApp' | 'failed';

@Component({
  selector: 'form[app-contact-form]',
  host: { '(submit)': 'submit($event)' },
  template: `
    <label
      >{{ text.name
      }}<input
        name="name"
        autocomplete="name"
        maxlength="80"
        required
        [value]="draft().name"
        (input)="edit('name', $event)"
    /></label>
    <label
      >{{ text.email
      }}<input
        name="email"
        type="email"
        autocomplete="email"
        maxlength="120"
        required
        [value]="draft().email"
        (input)="edit('email', $event)"
    /></label>
    <label class="lat"
      >{{ text.message
      }}<textarea
        name="message"
        maxlength="1500"
        required
        [value]="draft().message"
        (input)="edit('message', $event)"
      ></textarea>
    </label>
    <input
      class="gol"
      name="trap"
      tabindex="-1"
      autocomplete="off"
      aria-hidden="true"
      [value]="draft().trap"
      (input)="edit('trap', $event)"
    />
    <button class="trimite" type="submit" [disabled]="status() === 'sending'">
      {{ status() === 'sending' ? text.sending : text.send }}
    </button>
    <p class="note" role="status">{{ note() }}</p>
  `,
})
export class ContactForm {
  private readonly document = inject(DOCUMENT);
  private readonly messages = inject(Messages);
  private readonly visits = inject(Visits);
  protected readonly text = injectCv().form;
  protected readonly draft = this.messages.draft;
  protected readonly status = signal<Status>('idle');

  protected note(): string {
    const status = this.status();
    return status === 'idle' || status === 'sending' ? '' : this.text[status];
  }

  protected edit(field: keyof Message, event: Event): void {
    const { value } = event.target as HTMLInputElement;
    this.draft.update((draft) => ({ ...draft, [field]: value }));
  }

  protected async submit(event: Event): Promise<void> {
    event.preventDefault();
    const message = this.draft();
    if (message.trap) return;

    if (!CONTACT_FORM.url) {
      const link = this.document.createElement('a');
      link.href = mailtoLink(message, this.text.subject);
      link.target = '_blank';
      link.rel = 'noopener';
      link.click();
      this.status.set('openedMailApp');
      return;
    }

    this.status.set('sending');
    const sent = await this.messages.send(message, this.text.subject);
    this.status.set(sent ? 'sent' : 'failed');
    this.visits.event(sent ? 'Message sent' : 'Message failed');
    if (sent) this.draft.set(EMPTY);
  }
}
