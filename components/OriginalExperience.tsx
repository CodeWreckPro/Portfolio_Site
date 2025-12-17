import { getOriginalExperienceConfig } from '@/lib/sections';
import styles from './styles/experience.module.css';

export default async function OriginalExperience() {
  const experience = await getOriginalExperienceConfig();
  return (
    <div style={{ background: 'var(--bg-dark)' }}>
      <div className="container" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <h2 style={{ fontSize: 'var(--font-title)', margin: 0, marginBottom: 16 }}>Original Experience</h2>
        <div className={styles.grid}>
          {experience.roles.map((role) => (
            <div key={role.id} className={styles.card}>
              <div className={styles.company}>
                {role.title} · {role.company}
              </div>
              <div className={styles.timeline}>{role.timeline}</div>
              <ul className={styles.list}>
                {role.highlights.map((h, i) => (
                  <li key={i} style={{ marginBottom: 6 }}>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
