import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { socials, email } from '../data';
import { SectionHead, reveal } from './Section';

// EmailJS public credentials (same as the previous site).
const EMAILJS = {
  service_id: 'service_j8fdg1s',
  template_id: 'template_4cvw9p4',
  user_id: '77x0XZhZ6lZDiAd20',
};

const empty = { firstName: '', lastName: '', email: '', phone: '', message: '' };

function Field({ label, name, type = 'text', value, onChange, required, textarea, disabled, autoComplete }) {
  const Tag = textarea ? 'textarea' : 'input';
  return (
    <label className={`field ${textarea ? 'field--area' : ''}`}>
      <Tag
        name={name}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        placeholder=" "
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
      />
      <span>{label}{!required && <em> (optional)</em>}</span>
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...EMAILJS,
          template_params: {
            from_name: `${form.firstName} ${form.lastName}`.trim(),
            from_email: form.email,
            contact_number: form.phone,
            message: form.message,
            to_email: email,
          },
        }),
      });
      if (!res.ok) throw new Error(`EmailJS ${res.status}`);
      setStatus('sent');
      setForm(empty);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = `mailto:${email}`;
    }
  };

  const busy = status === 'sending';

  return (
    <section id="contact" className="section section--alt">
      <div className="wrap">
        <SectionHead title="Let’s work together">
          Have a product to build or a team that needs a lead? Send a message and I’ll reply by email.
        </SectionHead>

        <div className="contact">
          <motion.form className="form spot" onSubmit={submit} {...reveal}>
            <div className="form__row">
              <Field label="First name" name="firstName" value={form.firstName} onChange={set} required disabled={busy} autoComplete="given-name" />
              <Field label="Last name" name="lastName" value={form.lastName} onChange={set} required disabled={busy} autoComplete="family-name" />
            </div>
            <div className="form__row">
              <Field label="Email" name="email" type="email" value={form.email} onChange={set} required disabled={busy} autoComplete="email" />
              <Field label="Phone" name="phone" type="tel" value={form.phone} onChange={set} disabled={busy} autoComplete="tel" />
            </div>
            <Field label="Message" name="message" textarea value={form.message} onChange={set} required disabled={busy} />

            <div className="form__foot">
              <button type="submit" className="btn btn--primary" disabled={busy}>
                {busy ? <><span className="spin" aria-hidden="true" />Sending</> : 'Send message'}
              </button>
              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.p key="ok" className="form__note form__note--ok" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    Message sent. I’ll reply to the email you gave.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p key="err" className="form__note form__note--err" role="alert" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    The message didn’t go through. Email me directly at {email}.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </motion.form>

          <motion.aside className="contact__side" {...reveal} transition={{ ...reveal.transition, delay: 0.1 }}>
            <div className="contact__card">
              <p className="contact__label">Email</p>
              <a className="contact__email" href={`mailto:${email}`}>{email.split('@')[0]}<wbr />@{email.split('@')[1]}</a>
              <button type="button" className="btn btn--small btn--ghost" onClick={copy}>
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>
            <ul className="socials">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    <span>{s.label}</span>
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
