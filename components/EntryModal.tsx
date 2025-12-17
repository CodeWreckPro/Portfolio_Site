'use client';
import { useEffect, useState } from 'react';

type FormState = {
  name: string;
  company: string;
  email?: string;
};

export default function EntryModal() {
  const [open, setOpen] = useState(true);
  const [form, setForm] = useState<FormState>({ name: '', company: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener('open-entry-modal', onOpen as EventListener);
    return () => window.removeEventListener('open-entry-modal', onOpen as EventListener);
  }, []);

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('visitor') : null;
    if (saved) {
      setOpen(false);
    }
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.company) return;
    setSubmitting(true);
    const payload = { ...form, timestamp: new Date().toISOString() };
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      window.localStorage.setItem('visitor', JSON.stringify(form));
      setOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="entry-title"
      style={{
        position: 'fixed',
        inset: 0,
        display: 'grid',
        placeItems: 'center',
        backdropFilter: 'blur(8px)',
        background: 'rgba(11,11,15,0.6)',
        zIndex: 1000
      }}
    >
      <form
        onSubmit={onSubmit}
        style={{
          background: 'var(--card-dark)',
          color: 'var(--text-primary-dark)',
          borderRadius: 12,
          padding: 24,
          width: 'min(520px, 92vw)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
        }}
      >
        <h2 id="entry-title" style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 12 }}>Let’s personalize</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          <label>
            <span>Name</span>
            <input
              aria-label="Name"
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              style={{
                width: '100%',
                marginTop: 6,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #2a2a34',
                background: '#0f0f14',
                color: 'var(--text-primary-dark)'
              }}
            />
          </label>
          <label>
            <span>Company</span>
            <input
              aria-label="Company"
              required
              value={form.company}
              onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
              style={{
                width: '100%',
                marginTop: 6,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #2a2a34',
                background: '#0f0f14',
                color: 'var(--text-primary-dark)'
              }}
            />
          </label>
          <label>
            <span>Email (optional)</span>
            <input
              aria-label="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              style={{
                width: '100%',
                marginTop: 6,
                padding: '10px 12px',
                borderRadius: 8,
                border: '1px solid #2a2a34',
                background: '#0f0f14',
                color: 'var(--text-primary-dark)'
              }}
            />
          </label>
          <button
            type="submit"
            disabled={submitting}
            style={{
              marginTop: 8,
              padding: '12px 16px',
              borderRadius: 10,
              border: 'none',
              background: 'var(--accent)',
              color: '#001',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 0 20px rgba(92,255,199,0.35)'
            }}
          >
            {submitting ? 'Submitting...' : 'Enter'}
          </button>
        </div>
      </form>
    </div>
  );
}
