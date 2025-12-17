export type Summary = {
  title: string;
  subtitle: string;
};

export type SkillsGroup = {
  id: string;
  title: string;
  items: string[];
};

export type Role = {
  id: string;
  company: string;
  title: string;
  timeline: string;
  highlights: string[];
};

export type Project = {
  name: string;
  tagline: string;
  tech: string[];
  problem: string;
  solution: string;
  impact: string;
};

export type Education = {
  institution: string;
  location: string;
  degree: string;
  duration: string;
};
