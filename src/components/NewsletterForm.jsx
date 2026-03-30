import { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterForm({ source = 'site', layout = 'centered' }) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const isSubmitting = status === 'submitting';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  const handleSubmit = async (event) => {
    event.preventDefault();

    const trimmedEmail = email.trim();
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setMessage('Enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: trimmedEmail,
          source,
          company,
          page: window.location.pathname,
        }),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.message || 'Subscription failed. Please try again.');
      }

      setStatus('success');
      setMessage(payload?.message || 'Check your inbox to confirm your subscription.');
      setEmail('');
      setCompany('');
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Subscription failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div
        style={{
          display: 'flex',
          gap: '0.75rem',
          maxWidth: layout === 'centered' ? '420px' : '100%',
          margin: layout === 'centered' ? '0 auto' : '0',
          flexWrap: 'wrap',
          justifyContent: layout === 'centered' ? 'center' : 'flex-start',
        }}
      >
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="your@email.com"
          autoComplete="email"
          inputMode="email"
          required
          disabled={isSubmitting}
          aria-label="Email address"
          style={{
            flex: 1,
            minWidth: '200px',
            padding: '12px 20px',
            background: 'rgba(255,255,255,0.06)',
            border: `1px solid ${isError ? 'rgba(255,59,111,0.45)' : 'var(--border2)'}`,
            borderRadius: '50px',
            color: 'var(--text)',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            outline: 'none',
          }}
        />
        <input
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{
            position: 'absolute',
            opacity: 0,
            pointerEvents: 'none',
            width: '1px',
            height: '1px',
          }}
        />
        <button className="btn btn-primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Subscribing...' : isSuccess ? 'Subscribed' : 'Subscribe'}
        </button>
      </div>

      {message ? (
        <p
          style={{
            marginTop: '0.9rem',
            fontSize: '12px',
            color: isError ? 'var(--accent3)' : 'var(--muted2)',
            lineHeight: 1.6,
          }}
        >
          {message}
        </p>
      ) : (
        <p style={{ fontSize: '11px', color: 'var(--muted)', marginTop: '1rem' }}>
          Your email is saved to the TrendPulse list and a welcome email is sent right away.
        </p>
      )}
    </form>
  );
}
