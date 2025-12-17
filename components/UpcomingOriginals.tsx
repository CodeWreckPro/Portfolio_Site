'use client';
import { getUpcomingOriginalsConfig } from '@/lib/sections';
import { useEffect, useState } from 'react';

export default function UpcomingOriginals() {
  const [cards, setCards] = useState<{ id: string; title: string }[]>([]);
  useEffect(() => {
    const saved = window.localStorage.getItem('visitor');
    const v = saved ? JSON.parse(saved) : { company: 'your company' };
    getUpcomingOriginalsConfig().then((cfg) => {
      const personalized = cfg.cards.map((c: any) => ({
        id: c.id,
        title: c.title.replace('your company', v.company || 'your company')
      }));
      setCards(personalized);
    });
  }, []);
  return (
    <div style={{ background: 'var(--bg-dark)' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 40 }}>
        <h2 style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 16 }}>Upcoming Originals</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
          {cards.map((c) => (
            <div
              key={c.id}
              style={{
                background: 'var(--card-dark)',
                borderRadius: 12,
                padding: 16,
                border: '1px solid #22232b'
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600 }}>{c.title}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
