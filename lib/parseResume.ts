import fs from 'node:fs/promises';
import path from 'node:path';
import type { Education, Project, Role, SkillsGroup, Summary } from './types';

const root = process.cwd();
const txt = (name: string) => path.join(root, `${name}.txt`);

export async function parseSummary(): Promise<Summary> {
  const raw = await fs.readFile(txt('summary'), 'utf-8');
  const editorial = raw
    .replace(/\s+/g, ' ')
    .trim();
  const lines = editorial.split('. ').filter(Boolean);
  const title = lines[0];
  const subtitle = lines.slice(1).join('. ');
  return { title, subtitle };
}

export async function parseSkills(): Promise<SkillsGroup[]> {
  const raw = await fs.readFile(txt('skills'), 'utf-8');
  const lines = raw.split('\n').map((l) => l.trim());
  const pick = (label: string) => {
    const idx = lines.findIndex((l) => l.startsWith(label));
    if (idx === -1) return '';
    return lines[idx + 1] ?? '';
  };
  const groups: SkillsGroup[] = [
    { id: 'programming', title: 'Programming', items: pick('Programming & Languages:').split(',').map((s) => s.trim()) },
    { id: 'frameworks', title: 'Frameworks & Platforms', items: pick('Frameworks & Platforms:').split(',').map((s) => s.trim()) },
    { id: 'databases', title: 'Databases & Data Systems', items: pick('Databases & Data Systems:').split(',').map((s) => s.trim()) },
    { id: 'cloud', title: 'Cloud & DevOps', items: pick('Cloud & DevOps:').split(',').map((s) => s.trim()) },
    { id: 'testing', title: 'Automation & Testing', items: pick('Automation & Testing:').split(',').map((s) => s.trim()) },
    { id: 'ai', title: 'AI, ML & Computer Vision', items: pick('AI, ML & Computer Vision:').split(',').map((s) => s.trim()) },
    { id: 'embedded', title: 'Embedded & Systems Engineering', items: pick('Embedded & Systems Engineering:').split(',').map((s) => s.trim()) },
    { id: 'tools', title: 'Tools & IDEs', items: pick('Tools & IDEs:').split(',').map((s) => s.trim()) }
  ].map((g) => ({ ...g, items: g.items.filter(Boolean) }));
  return groups;
}

export async function parseExperience(): Promise<Role[]> {
  const raw = await fs.readFile(txt('experience'), 'utf-8');
  const roles: Role[] = [];
  const blocks = raw.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  let current: Partial<Role> = {};
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim());
    if (lines[0]?.includes('Siemens Healthineers')) {
      current.company = 'Siemens Healthineers';
      continue;
    }
    if (lines[0]?.includes('Software Engineer 1')) {
      current.title = 'Software Engineer 1 (Advanced Therapy)';
      current.timeline = 'July 2023 – Present';
      current.highlights = [];
      continue;
    }
    if (lines[0]?.includes('Software Engineer Intern')) {
      if (current.title) {
        roles.push({
          id: 'siemens-se1',
          company: current.company!,
          title: current.title!,
          timeline: current.timeline!,
          highlights: current.highlights!
        });
      }
      current = {
        company: 'Siemens Healthineers',
        title: 'Software Engineer Intern',
        timeline: 'February 2023 – July 2023',
        highlights: []
      };
      continue;
    }
    if (lines[0]?.includes('Beneath-a-Tree')) {
      if (current.title) {
        roles.push({
          id: current.title.includes('Intern') ? 'siemens-intern' : 'siemens-se1',
          company: 'Siemens Healthineers',
          title: current.title!,
          timeline: current.timeline!,
          highlights: current.highlights!
        });
      }
      current = {
        company: 'Beneath-a-Tree',
        title: 'Techno-Managerial STEM Intern',
        timeline: 'February 2022 – March 2022',
        highlights: []
      };
      continue;
    }
    const bullets = lines.filter((l) => l.startsWith('▪')).map((l) => l.replace(/^▪\s*/, '').trim());
    if (bullets.length) {
      current.highlights = [...(current.highlights ?? []), ...bullets];
    }
  }
  if (current.title) {
    roles.push({
      id: current.company === 'Beneath-a-Tree' ? 'beneath-a-tree' : current.title!.includes('Intern') ? 'siemens-intern' : 'siemens-se1',
      company: current.company!,
      title: current.title!,
      timeline: current.timeline!,
      highlights: current.highlights!
    });
  }
  return roles;
}

export async function parseProjects(): Promise<Project[]> {
  const raw = await fs.readFile(txt('projects'), 'utf-8');
  const segments = raw.split('[PROJECT]').map((s) => s.split('[/PROJECT]')[0]).map((s) => s.trim()).filter(Boolean);
  const projects: Project[] = segments.map((seg) => {
    const get = (key: string) => {
      const m = seg.match(new RegExp(`${key}:\\s*([\\s\\S]*?)(?:\\n\\w|$)`));
      return m ? m[1].trim() : '';
    };
    const name = get('name');
    const tagline = get('tagline');
    const tech = get('tech').split(',').map((t) => t.trim()).filter(Boolean);
    const problem = get('problem');
    const solution = get('solution');
    const impact = get('impact');
    return { name, tagline, tech, problem, solution, impact };
  });
  return projects;
}

export async function parseEducation(): Promise<Education> {
  const raw = await fs.readFile(txt('education'), 'utf-8');
  const get = (key: string) => {
    const m = raw.match(new RegExp(`${key}:\\s*(.*)`));
    return m ? m[1].trim() : '';
  };
  return {
    institution: get('institution'),
    location: get('location'),
    degree: get('degree'),
    duration: get('duration')
  };
}
