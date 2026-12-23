export interface SocialLink {
  id: 'linkedin' | 'github' | 'x';
  label: string;
  handle: string;
  href: string;
  icon: 'linkedin' | 'github' | 'x';
}

export interface NavItem {
  id: string;
  label: string;
  href: `#${string}`;
}

export interface ProfileData {
  name: string;
  shortName: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  language: string;
  cvPath: string;
  hero: {
    eyebrow: string;
    headline: string;
    subtext: string;
    ctaWork: string;
    ctaCv: string;
    ctaContact: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  socials: SocialLink[];
  nav: NavItem[];
}

export const profile: ProfileData = {
  name: 'Melese Tesfa',
  shortName: 'MT',
  title: 'Software Developer (Full Stack, Web and Mobile) and UI/UX Designer',
  location: 'Addis Ababa, Ethiopia',
  email: 'ltmelese@gmail.com',
  phone: '+251 923 98 98 80',
  phoneHref: 'tel:+251923989880',
  language: 'English',
  cvPath: '/Melese_Tesfa_CV.pdf',
  hero: {
    eyebrow: 'Full Stack Developer & UI/UX Designer',
    headline: 'I build fast, friendly web and mobile apps.',
    subtext:
      'Full-stack developer working with React, JavaScript and Flutter, based in Addis Ababa.',
    ctaWork: 'View my work',
    ctaCv: 'Download CV',
    ctaContact: 'Contact me',
  },
  about: {
    eyebrow: 'About',
    heading: 'From clean interfaces to reliable backends',
    body: "I'm a Computer Science student of Unity University who builds web and mobile applications from interface to backend. I care about clean code, usable design and clear communication.",
  },
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'melese-tesfa',
      href: 'https://www.linkedin.com/in/melese-tesfa-29b856373',
      icon: 'linkedin',
    },
    {
      id: 'github',
      label: 'GitHub',
      handle: '@zeFitawrari',
      href: 'https://github.com/zeFitawrari',
      icon: 'github',
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      handle: '@melese_tes29905',
      href: 'https://x.com/melese_tes29905',
      icon: 'x',
    },
  ],
  nav: [
    { id: 'hero', label: 'Home', href: '#hero' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'faq', label: 'FAQ', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],
};
