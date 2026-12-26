'use client';

import { type FormEvent, type ReactNode, useState } from 'react';
import { site } from '@/lib/site';

/**
 * Public Web3Forms key: submissions are emailed to the inbox it was registered with.
 * Leave it empty and the form opens the visitor's email app instead.
 */
const WEB3FORMS_ACCESS_KEY: string = '21dffafe-1061-4831-b7e4-c0cfdf95bb91';

const needs = [
  'Website — new site or redesign',
  'Business software — inventory, CRM or portal',
  'Automation — forms, alerts or API connection',
  'Fix or update an existing site',
  'Not sure yet',
];

type Status =
  | { state: 'idle' | 'sending' | 'mailto' | 'incomplete' | 'failed' }
  | { state: 'sent'; contact: string };

const ERROR_COLOR = '#E0857A';

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (key: string) => String(data.get(key) ?? '').trim();
    const name = value('name');
    const business = value('business');
    const contact = value('contact');
    const need = value('needs');
    const message = value('message');

    if (!name || !contact) {
      setStatus({ state: 'incomplete' });
      return;
    }

    const subject = `Website request — ${business || name}`;

    if (!WEB3FORMS_ACCESS_KEY) {
      const body = `Name: ${name}\nBusiness: ${business}\nContact: ${contact}\nNeeds: ${need}\n\n${message}`;
      setStatus({ state: 'mailto' });
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus({ state: 'sending' });
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: 'Velora',
          subject,
          name,
          business,
          contact,
          needs: need,
          message,
          botcheck: data.has('botcheck'),
        }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message || `bad status ${res.status}`);
      setStatus({ state: 'sent', contact });
    } catch {
      setStatus({ state: 'failed' });
    }
  }

  if (status.state === 'sent') {
    return (
      <div className="form reveal in" role="status">
        <div style={{ border: '1px solid var(--gold-dim)', borderRadius: 4, padding: '1.6rem' }}>
          <div className="label">Message sent</div>
          <p style={{ margin: '.7rem 0 0', color: 'var(--text)' }}>
            Thanks — we&apos;ll reply to <strong>{status.contact}</strong> with a price and a
            timeline, usually the same day.
          </p>
        </div>
      </div>
    );
  }

  const isError = status.state === 'incomplete' || status.state === 'failed';
  const notes: Partial<Record<Status['state'], ReactNode>> = {
    incomplete: 'Add your name and a way to reach you.',
    mailto: 'Opening your email app…',
    failed: (
      <>
        That didn&apos;t send. Email{' '}
        <a href={`mailto:${site.email}`} style={{ color: 'var(--gold)' }}>
          {site.email}
        </a>{' '}
        or message us on WhatsApp.
      </>
    ),
  };

  return (
    <form className="form reveal" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" type="text" autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="business">Business name</label>
        <input id="business" name="business" type="text" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="reply">Email or phone</label>
        <input id="reply" name="contact" type="text" />
      </div>
      <div className="field">
        <label htmlFor="kind">What do you need?</label>
        <select id="kind" name="needs">
          {needs.map((need) => (
            <option key={need}>{need}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="msg">Details</label>
        <textarea id="msg" name="message" rows={4} />
      </div>
      <input
        type="checkbox"
        name="botcheck"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
      />
      <button className="btn" type="submit" disabled={status.state === 'sending'}>
        {status.state === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p
        role="status"
        style={{
          fontSize: '.8rem',
          minHeight: '1.2em',
          margin: 0,
          color: isError ? ERROR_COLOR : undefined,
        }}
      >
        {notes[status.state]}
      </p>
    </form>
  );
}
