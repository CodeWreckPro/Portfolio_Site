'use client';
import { useEffect, useState } from 'react';

export default function HeaderBanner() {
  const [name, setName] = useState<string | null>(null);
  useEffect(() => {
    const saved = window.localStorage.getItem('visitor');
    if (saved) {
      const v = JSON.parse(saved) as { name?: string };
      setName(v.name ?? null);
    }
  }, []);
  if (!name) return null;
  return (
    <div
      className="container"
      style={{
        paddingTop: 12,
        paddingBottom: 12,
        color: 'var(--text-secondary-dark)'
      }}
    >
      <div style={{ fontSize: 14 }}>Welcome, {name}</div>
    </div>
  );
}
