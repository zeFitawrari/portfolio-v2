export interface SkillGroup {
  id: 'frontend' | 'mobile' | 'backend' | 'design';
  title: string;
  description: string;
  skills: string[];
  span?: 'wide' | 'normal';
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Front End',
    description: 'Accessible, responsive web interfaces built with modern tooling.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
    span: 'wide',
  },
  {
    id: 'mobile',
    title: 'Mobile',
    description: 'Cross-platform mobile apps for Android and iOS.',
    skills: ['Flutter', 'React Native'],
    span: 'normal',
  },
  {
    id: 'backend',
    title: 'Back End & Languages',
    description: 'Server-side logic, APIs, databases, and core programming.',
    skills: ['Node.js', 'PHP', 'C++'],
    span: 'normal',
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Interface systems, visual polish, and user-centered flows.',
    skills: ['Photoshop', 'UI/UX'],
    span: 'wide',
  },
];
