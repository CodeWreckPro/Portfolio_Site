'use client';
import { getContactCTAConfig } from '@/lib/sections';
import { useEffect, useState } from 'react';

export default function ContactCTA() {
  const [config, setConfig] = useState<{ title: string; subtitle: string; buttonLabel: string; glowIntensity: number } | null>(null);
  useEffect(() => {
    getContactCTAConfig().then((c) => setConfig(c));
  }, []);
  return (
    <div style={{ background: 'var(--bg-dark)' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 80 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            background: 'var(--card-dark)',
            border: '1px solid #22232b',
            borderRadius: 14,
            padding: 22
          }}
        >
          <div>
            <div style={{ fontSize: 'var(--font-title)', marginBottom: 6 }}>{config?.title ?? 'Let’s build something impactful'}</div>
            <div style={{ color: 'var(--text-secondary-dark)' }}>{config?.subtitle ?? 'Reach out and I’ll get back to you'}</div>
          </div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              const ev = new CustomEvent('open-entry-modal');
              window.dispatchEvent(ev);
            }}
            style={{
              padding: '12px 16px',
              borderRadius: 10,
              border: 'none',
              background: 'var(--accent)',
              color: '#001',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: `0 0 24px rgba(92,255,199,${config?.glowIntensity ?? 0.45})`
            }}
          >
            {config?.buttonLabel ?? 'Contact'}
          </a>
        </div>
      </div>
    </div>
  );
}
