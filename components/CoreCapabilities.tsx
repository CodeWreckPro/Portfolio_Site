import { getCoreCapabilitiesConfig } from '@/lib/sections';

export default async function CoreCapabilities() {
  const caps = await getCoreCapabilitiesConfig();
  return (
    <div style={{ background: 'var(--bg-light)', color: 'var(--text-primary-light)' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <h2 style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 12 }}>Core Capabilities</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {caps.groups.map((g) => (
            <div
              key={g.id}
              style={{
                background: 'var(--card-light)',
                borderRadius: 12,
                padding: 16,
                border: '1px solid var(--border-light)'
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 8 }}>{g.title}</div>
              <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
                {g.items.map((item) => (
                  <div
                    key={item}
                    style={{
                      background: '#f0f0f2',
                      border: '1px solid var(--border-light)',
                      borderRadius: 10,
                      padding: '8px 10px',
                      whiteSpace: 'nowrap',
                      fontSize: 14
                    }}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
