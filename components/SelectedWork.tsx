'use client';
import { getSelectedWorkConfig } from '@/lib/sections';
import { useEffect, useState } from 'react';

export default function SelectedWork() {
  const [projects, setProjects] = useState<any[]>([]);
  const [modal, setModal] = useState<{ open: boolean; project?: any }>({ open: false });
  useEffect(() => {
    getSelectedWorkConfig().then((work) => setProjects(work.projects));
  }, []);
  return (
    <div style={{ background: 'var(--bg-dark)', position: 'relative' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <h2 style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 12 }}>Selected Work</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {projects.map((p) => (
            <button
              key={p.name}
              onClick={() => setModal({ open: true, project: p })}
              style={{
                textAlign: 'left',
                background: 'var(--card-dark)',
                borderRadius: 12,
                padding: 16,
                border: '1px solid #22232b',
                cursor: 'pointer'
              }}
            >
              <div style={{ fontWeight: 600 }}>{p.name}</div>
              <div style={{ color: 'var(--text-secondary-dark)', fontSize: 14 }}>{p.tagline}</div>
            </button>
          ))}
        </div>
      </div>
      {modal.open && modal.project && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            backdropFilter: 'blur(8px)',
            background: 'rgba(11,11,15,0.6)'
          }}
          onClick={() => setModal({ open: false })}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(760px, 94vw)',
              background: 'var(--card-dark)',
              border: '1px solid #22232b',
              borderRadius: 14,
              padding: 22,
              transform: 'scale(0.98)',
              animation: 'zoomIn 180ms ease forwards'
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{modal.project.name}</div>
            <div style={{ color: 'var(--text-secondary-dark)', marginBottom: 12 }}>{modal.project.tagline}</div>
            <div style={{ display: 'grid', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 600 }}>Problem</div>
                <div style={{ color: 'var(--text-secondary-dark)' }}>{modal.project.problem}</div>
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>Solution</div>
                <div style={{ color: 'var(--text-secondary-dark)' }}>{modal.project.solution}</div>
              </div>
              <div>
                <div style={{ fontWeight: 600 }}>Impact</div>
                <div style={{ color: 'var(--text-secondary-dark)' }}>{modal.project.impact}</div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`@keyframes zoomIn { to { transform: scale(1) } }`}</style>
    </div>
  );
}
