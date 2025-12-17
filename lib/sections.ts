import fs from 'node:fs/promises';
import path from 'node:path';
import { parseEducation, parseExperience, parseProjects, parseSkills, parseSummary } from './parseResume';

const sectionsDir = path.join(process.cwd(), 'public', 'data', 'sections');
const readSection = async (file: string) => {
  try {
    const p = path.join(sectionsDir, file);
    const raw = await fs.readFile(p, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export async function getHeroConfig() {
  const summary = await parseSummary();
  const cfg = (await readSection('hero.json')) ?? { background: { parallax: true, intensity: 0.15 } };
  return {
    title: summary.title,
    subtitle: summary.subtitle,
    background: cfg.background
  };
}

export async function getUpcomingOriginalsConfig() {
  const cfg = (await readSection('upcomingOriginals.json')) ?? {
    cards: [
      { id: 'interview', template: 'The amazing interview experience at {Company}' },
      { id: 'life', template: 'Life at {Company}' }
    ]
  };
  const company = 'your company';
  return {
    cards: cfg.cards.map((c: any) => ({ id: c.id, title: c.template.replace('{Company}', company) }))
  };
}

export async function getOriginalExperienceConfig() {
  const roles = await parseExperience();
  const cfg = (await readSection('originalExperience.json')) ?? { layout: { featuredCount: 1, expandMode: 'panel' } };
  const ordered = [...roles].reverse();
  return { roles: ordered, layout: cfg.layout };
}

export async function getCoreCapabilitiesConfig() {
  const groups = await parseSkills();
  const cfg = (await readSection('coreCapabilities.json')) ?? { groupsOrder: groups.map((g) => g.id) };
  const ordered = cfg.groupsOrder
    ? cfg.groupsOrder.map((id: string) => groups.find((g) => g.id === id)).filter(Boolean)
    : groups;
  return { groups: ordered };
}

export async function getSelectedWorkConfig() {
  const projects = await parseProjects();
  const cfg = (await readSection('selectedWork.json')) ?? { modal: { enabled: true, showFields: ['problem', 'solution', 'impact'] } };
  return { projects, modal: cfg.modal };
}

export async function getEducationSectionConfig() {
  const edu = await parseEducation();
  const cfg = (await readSection('educationSection.json')) ?? { showLocation: true };
  return { ...edu, ...cfg };
}

export async function getContactCTAConfig() {
  const cfg = (await readSection('contactCTA.json')) ?? {
    title: 'Let’s build something impactful',
    subtitle: 'Reach out and I’ll get back to you',
    buttonLabel: 'Contact',
    glowIntensity: 0.45
  };
  return cfg;
}
