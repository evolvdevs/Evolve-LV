'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { Content } from '@/content';
import { SITE, whatsappLink } from '@/lib/site';
import { ArrowIcon } from './Icons';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unconfigured' | 'cooldown';
type FieldName = 'name' | 'email' | 'service' | 'message';
type Errors = Partial<Record<FieldName, string>>;

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const COOLDOWN_MS = 60_000; // minimum gap between two sends from the same browser
const MIN_FILL_MS = 3_000; // forms submitted faster than this are treated as bots
const STORAGE_KEY = 'evolv:last-inquiry';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readLastSent(): number {
  try {
    return Number(window.localStorage.getItem(STORAGE_KEY)) || 0;
  } catch {
    return 0;
  }
}
function writeLastSent(): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    /* storage unavailable: the in-memory lock still prevents double sends */
  }
}

export function ContactForm({ c, lang }: { c: Content; lang: string }) {
  const f = c.form;
  const [values, setValues] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
    website: '', // honeypot
  });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const lockRef = useRef(false);
  const mountedAt = useRef(0);
  const formRef = useRef<HTMLFormElement | null>(null);
  const statusRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'unconfigured' || status === 'cooldown') {
      statusRef.current?.focus();
    }
  }, [status]);

  const validate = (v = values): Errors => {
    const next: Errors = {};
    if (v.name.trim().length < 2) next.name = f.errors.name;
    if (!EMAIL_RE.test(v.email.trim())) next.email = f.errors.email;
    if (!v.service) next.service = f.errors.service;
    if (v.message.trim().length < 10) next.message = f.errors.message;
    return next;
  };

  const setField = (name: keyof typeof values, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (name in errors) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name as FieldName];
        return copy;
      });
    }
  };

  const onBlur = (name: FieldName) => {
    const msg = validate()[name];
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lockRef.current || status === 'sending') return;

    const found = validate();
    setErrors(found);
    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Spam checks: honeypot filled, or submitted unrealistically fast. Pretend success.
    if (values.website || Date.now() - mountedAt.current < MIN_FILL_MS) {
      setStatus('success');
      return;
    }
    if (Date.now() - readLastSent() < COOLDOWN_MS) {
      setStatus('cooldown');
      return;
    }
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus('unconfigured');
      return;
    }

    lockRef.current = true;
    setStatus('sending');
    try {
      const { send } = await import('@emailjs/browser');
      await send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: values.name.trim(),
          reply_to: values.email.trim(),
          company: values.company.trim() || '-',
          service: values.service,
          message: values.message.trim(),
          subject: f.emailSubject,
          page_language: lang === 'ar' ? 'Arabic' : 'English',
        },
        { publicKey: PUBLIC_KEY },
      );
      writeLastSent();
      setStatus('success');
    } catch (err) {
      const code = (err as { status?: number } | null)?.status;
      setStatus(code === 429 ? 'cooldown' : 'error');
    } finally {
      lockRef.current = false;
    }
  }

  const reset = () => {
    setValues({ name: '', email: '', company: '', service: '', message: '', website: '' });
    setErrors({});
    mountedAt.current = Date.now();
    setStatus('idle');
  };

  const fallbackLinks = (
    <p className="form__fallback">
      <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
      <span aria-hidden="true"> · </span>
      <a href={whatsappLink(c.contactPage.whatsappMessage)} target="_blank" rel="noopener noreferrer">
        {c.contactPage.whatsappLabel}
      </a>
    </p>
  );

  if (status === 'success') {
    return (
      <div className="form__panel form__panel--success" role="status" tabIndex={-1} ref={statusRef}>
        <h3 className="form__panel-title">{f.successTitle}</h3>
        <p>{f.success}</p>
        <button type="button" className="btn btn--outline" onClick={reset}>
          {f.sendAnother}
        </button>
      </div>
    );
  }

  const banner =
    status === 'error' ? (
      <div className="form__panel form__panel--error" role="alert" tabIndex={-1} ref={statusRef}>
        <h3 className="form__panel-title">{f.errorTitle}</h3>
        <p>{f.error}</p>
        {fallbackLinks}
      </div>
    ) : status === 'unconfigured' ? (
      <div className="form__panel form__panel--error" role="alert" tabIndex={-1} ref={statusRef}>
        <p>{f.notConfigured}</p>
        {fallbackLinks}
      </div>
    ) : status === 'cooldown' ? (
      <div className="form__panel form__panel--error" role="alert" tabIndex={-1} ref={statusRef}>
        <p>{f.tooFast}</p>
      </div>
    ) : null;

  const sending = status === 'sending';

  return (
    <form className="form" ref={formRef} onSubmit={onSubmit} noValidate aria-busy={sending}>
      {banner}

      <div className="field">
        <label htmlFor="cf-name">{f.name}</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder={f.namePh}
          value={values.name}
          onChange={(e) => setField('name', e.target.value)}
          onBlur={() => onBlur('name')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? 'cf-name-err' : undefined}
          required
        />
        {errors.name && (
          <p id="cf-name-err" className="field__error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">{f.email}</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          dir="ltr"
          autoComplete="email"
          inputMode="email"
          placeholder={f.emailPh}
          value={values.email}
          onChange={(e) => setField('email', e.target.value)}
          onBlur={() => onBlur('email')}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? 'cf-email-err' : undefined}
          required
        />
        {errors.email && (
          <p id="cf-email-err" className="field__error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-company">
          {f.company} <span className="field__opt">({f.optional})</span>
        </label>
        <input
          id="cf-company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder={f.companyPh}
          value={values.company}
          onChange={(e) => setField('company', e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="cf-service">{f.service}</label>
        <select
          id="cf-service"
          name="service"
          value={values.service}
          onChange={(e) => setField('service', e.target.value)}
          onBlur={() => onBlur('service')}
          aria-invalid={errors.service ? true : undefined}
          aria-describedby={errors.service ? 'cf-service-err' : undefined}
          required
        >
          <option value="" disabled>
            {f.servicePh}
          </option>
          {f.serviceOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        {errors.service && (
          <p id="cf-service-err" className="field__error">
            {errors.service}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-message">{f.message}</label>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          placeholder={f.messagePh}
          value={values.message}
          onChange={(e) => setField('message', e.target.value)}
          onBlur={() => onBlur('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'cf-message-err' : undefined}
          required
        />
        {errors.message && (
          <p id="cf-message-err" className="field__error">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div className="field--trap" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input
          id="cf-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => setField('website', e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn--primary form__submit" disabled={sending}>
        {sending ? f.sending : status === 'error' ? f.retry : f.submit}
        {!sending && <ArrowIcon />}
      </button>
    </form>
  );
}
