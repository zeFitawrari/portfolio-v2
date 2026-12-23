export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  role: string;
  organization: string;
  location?: string;
  period: string;
  summary?: string;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: 'saiket-intern',
    type: 'work',
    role: 'Full Stack Development Intern',
    organization: 'SaiKet Systems',
    period: 'July – August 2026',
    summary:
      'Completed a professional internship in full-stack development. Certificate awarded 22 August 2026.',
  },
  {
    id: 'freelance',
    type: 'work',
    role: 'Freelance Developer',
    organization: 'Independent',
    location: 'Addis Ababa, Ethiopia',
    period: 'June 2023 – present',
  },
  {
    id: 'unity-bsc',
    type: 'education',
    role: 'BSc in Computer Science',
    organization: 'Unity University',
    location: 'Addis Ababa, Ethiopia',
    period: '2023 – 2026',
    summary: 'System design, software engineering and database management.',
  },
];
