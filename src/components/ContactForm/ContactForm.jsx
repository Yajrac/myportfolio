import { useState } from 'react';
import { buildMailto } from '../../utils/mailto.js';
import styles from './ContactForm.module.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function findErrors(values) {
  const errors = {};
  if (!values.name) errors.name = 'Enter your name.';
  if ('email' in values && !emailPattern.test(values.email)) {
    errors.email = 'Enter an email address, like name@example.com.';
  }
  if (!values.message) errors.message = 'Enter a message.';
  return errors;
}

// With an endpoint, the message is sent from the page.
// Without one, the visitor's email app opens with the message filled in.
export default function ContactForm({ to, endpoint }) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, sent, failed, opened

  const notes = {
    idle: endpoint
      ? 'Your name, email and message are delivered to me through Formspree.'
      : 'Your email app will open with this message. Press Send there to finish.',
    sending: 'Sending your message.',
    sent: 'Message sent. I will reply to the email address you entered.',
    failed: `Your message was not sent. Try again, or email ${to}.`,
    opened: `Press Send in your email app to finish. If nothing opened, email ${to}.`,
  };

  async function send(form, values) {
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Form service returned ${response.status}`);
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;

    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([field, value]) => [field, value.trim()]));
    const found = findErrors(values);
    const [firstError] = Object.keys(found);
    setErrors(found);

    if (firstError) {
      setStatus('idle');
      form.elements[firstError].focus();
    } else if (endpoint) {
      send(form, values);
    } else {
      setStatus('opened');
      window.location.href = buildMailto({ to, ...values });
      form.reset();
    }
  }

  const fieldProps = (field) => ({
    id: `contact-${field}`,
    name: field,
    className: styles.input,
    'aria-required': true,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  const renderError = (field) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className={styles.error}>
        {errors[field]}
      </p>
    );

  return (
    <form className={styles.form} aria-labelledby="contact-form-title" noValidate onSubmit={handleSubmit}>
      <h3 id="contact-form-title" className={styles.title}>
        Send a message
      </h3>
      <div className={styles.field}>
        <label htmlFor="contact-name">Your name</label>
        <input type="text" autoComplete="name" maxLength={80} placeholder="Juan Dela Cruz" {...fieldProps('name')} />
        {renderError('name')}
      </div>
      {endpoint && (
        <div className={styles.field}>
          <label htmlFor="contact-email">Your email</label>
          <input type="email" autoComplete="email" maxLength={254} placeholder="juan@example.com" {...fieldProps('email')} />
          {renderError('email')}
        </div>
      )}
      <div className={styles.field}>
        <label htmlFor="contact-message">Message</label>
        <textarea rows={5} maxLength={1200} placeholder="Hi Arjay, I would like to talk about..." {...fieldProps('message')} />
        {renderError('message')}
      </div>
      <button type="submit" className={styles.submit} aria-disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending' : 'Send message'}
      </button>
      <p role="status" className={status === 'failed' ? styles.error : styles.note}>
        {notes[status]}
      </p>
    </form>
  );
}
