import { getEducationSectionConfig } from '@/lib/sections';

export default async function Education() {
  const edu = await getEducationSectionConfig();
  return (
    <div style={{ background: 'var(--bg-light)', color: 'var(--text-primary-light)' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <h2 style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 12 }}>Education</h2>
        <div
          style={{
            background: 'var(--card-light)',
            borderRadius: 12,
            padding: 16,
            border: '1px solid var(--border-light)'
          }}
        >
          <div style={{ fontWeight: 600 }}>{edu.institution}</div>
          <div style={{ color: 'var(--text-secondary-light)', fontSize: 14 }}>
            {edu.degree} · {edu.duration}
          </div>
          <div style={{ marginTop: 8, fontSize: 14 }}>
            {edu.location}
          </div>
        </div>
      </div>
    </div>
  );
}
