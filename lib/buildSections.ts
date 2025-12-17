import fs from 'node:fs/promises';
import path from 'node:path';
import { parseSummary } from './parseResume';

const sectionsRoot = path.join(process.cwd(), 'public', 'data', 'sections');

export async function ensureSectionConfigs() {
  await fs.mkdir(sectionsRoot, { recursive: true });
  await Promise.all([
    writeIfMissing('entryModal.json', {
      title: 'Let’s personalize',
      fields: [
        { id: 'name', label: 'Name', required: true },
        { id: 'company', label: 'Company', required: true },
        { id: 'email', label: 'Email (optional)', required: false }
      ],
      submitLabel: 'Enter'
    }),
    writeIfMissing('hero.json', { background: { parallax: true, intensity: 0.15 } }),
    writeIfMissing('upcomingOriginals.json', {
      cards: [
        { id: 'interview', template: 'The amazing interview experience at {Company}' },
        { id: 'life', template: 'Life at {Company}' }
      ]
    }),
    writeIfMissing('originalExperience.json', { layout: { featuredCount: 1, expandMode: 'panel' } }),
    writeIfMissing('coreCapabilities.json', { groupsOrder: ['programming', 'frameworks', 'databases', 'cloud', 'testing', 'ai', 'embedded', 'tools'] }),
    writeIfMissing('selectedWork.json', { modal: { enabled: true, showFields: ['problem', 'solution', 'impact'] } }),
    writeIfMissing('educationSection.json', { showLocation: true }),
    writeIfMissing('contactCTA.json', {
      title: 'Let’s build something impactful',
      subtitle: 'Reach out and I’ll get back to you',
      buttonLabel: 'Contact',
      glowIntensity: 0.45
    })
  ]);
  const summary = await parseSummary();
  return summary;
}

async function writeIfMissing(file: string, data: unknown) {
  const p = path.join(sectionsRoot, file);
  try {
    await fs.access(p);
  } catch {
    await fs.writeFile(p, JSON.stringify(data, null, 2), 'utf-8');
  }
}
