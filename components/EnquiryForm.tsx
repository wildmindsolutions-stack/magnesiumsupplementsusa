'use client';

import { useEffect, useState } from 'react';
import Icon from './Icon';

type Props = { products: string[]; email: string; endpoint: string; siteName: string };

const REQUESTS = ['Quote', 'COA', 'Samples', 'Documents'];

export default function EnquiryForm({ products, email, endpoint, siteName }: Props) {
  const [product, setProduct] = useState(products[0] ?? '');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle');
  const [startedAt, setStartedAt] = useState('');

  // Pre-select the product passed as ?product=… from "Quote" buttons; note when the form was opened (spam check).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('product');
    if (q) setProduct(q);
    setStartedAt(String(Date.now()));
  }, []);

  /** Opens the visitor's email app with the enquiry filled in. */
  function openMail(data: FormData, requests: string) {
    const lines = [
      `Product: ${data.get('product')}`,
      `Request: ${requests || '-'}`,
      `Quantity: ${data.get('quantity') || '-'}`,
      `Application: ${data.get('application') || '-'}`,
      '',
      `${data.get('message') || ''}`,
      '',
      `${data.get('name')}`,
      `${data.get('company')}`,
      `${data.get('country')}`,
      `${data.get('email')}${data.get('phone') ? ` · ${data.get('phone')}` : ''}`,
    ];
    const subject = `Enquiry: ${data.get('product')} (${siteName})`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    setStatus('mailto');
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const requests = data.getAll('request').join(', ');
    data.set('request', requests);
    data.set('site', siteName);

    if (!endpoint) {
      openMail(data, requests);
      return;
    }

    setStatus('sending');
    let res: Response;
    try {
      res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
    } catch {
      // Offline or blocked: let the visitor send it from their email app instead.
      openMail(data, requests);
      return;
    }
    // Sent only when /api/contact confirms it with {"ok":true}. A static host without the API returns an
    // error page instead, so fall back to the email app.
    const body = await res.json().catch(() => null);
    const confirmed = !!body && typeof body === 'object' && (body.ok === true || (body.ok !== false && 'next' in body));
    if (res.ok && confirmed) {
      form.reset();
      setStatus('sent');
    } else if (res.status === 422) {
      setStatus('error');
    } else {
      openMail(data, requests);
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-done" role="status">
        <span className="feature-icon"><Icon name="check" size={24} /></span>
        <h3>Thank you, your enquiry has been sent.</h3>
        <p>We’ll get back to you within 24 hours.</p>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="form-row">
        <label>
          Product <span aria-hidden="true">*</span>
          <select name="product" required value={product} onChange={(e) => setProduct(e.target.value)}>
            {!products.includes(product) && product && <option value={product}>{product}</option>}
            {products.map((p) => <option key={p}>{p}</option>)}
            <option>Other / multiple products</option>
          </select>
        </label>
        <label>
          Quantity required
          <input name="quantity" placeholder="e.g. 500 kg, then 2 MT/year" />
        </label>
      </div>

      <fieldset className="form-checks">
        <legend>I would like</legend>
        {REQUESTS.map((r, i) => (
          <label key={r} className="check">
            <input type="checkbox" name="request" value={r} defaultChecked={i === 0} /> {r}
          </label>
        ))}
      </fieldset>

      <div className="form-row">
        <label>
          Full name <span aria-hidden="true">*</span>
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Company <span aria-hidden="true">*</span>
          <input name="company" required autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Work email <span aria-hidden="true">*</span>
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <div className="form-row">
        <label>
          Country <span aria-hidden="true">*</span>
          <input name="country" required autoComplete="country-name" />
        </label>
        <label>
          Application
          <input name="application" placeholder="e.g. capsules, RTD beverage, tablets" />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={4} placeholder="Grade or monograph, packaging, target price, delivery location…" />
      </label>
      {/* Spam trap for form services. Humans never see or fill it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <input type="hidden" name="_t" value={startedAt} />
      <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send enquiry'} <Icon name="arrow" size={18} />
      </button>
      {status === 'error' && <p className="form-error" role="alert">Sorry, that didn’t go through. Please check the required fields, or email us at <a href={`mailto:${email}`}>{email}</a>.</p>}
      {status === 'mailto' && <p className="form-note" role="status">Your email app should now open with the enquiry filled in. If it doesn’t, email us at <a href={`mailto:${email}`}>{email}</a>.</p>}
      <p className="form-note">We’ll get back to you within 24 hours. Your details are only used to answer this enquiry.</p>
    </form>
  );
}
