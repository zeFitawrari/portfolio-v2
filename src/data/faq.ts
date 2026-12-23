export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'services',
    question: 'What services do you offer?',
    answer:
      'I design and build responsive websites, full-stack web applications, cross-platform mobile apps with Flutter and React Native, and UI/UX prototypes.',
  },
  {
    id: 'start-project',
    question: 'How do we start a project together?',
    answer:
      'Send a message with your goals, key features, and preferred platform. We will review the requirements together, agree on scope and milestones, and begin with an interface plan before development.',
  },
  {
    id: 'responsive-approach',
    question: 'How do you approach responsive design?',
    answer:
      'I build mobile-first layouts using semantic HTML, fluid spacing, accessible contrast, and real device testing across phone, tablet, and desktop widths so every screen feels natural.',
  },
  {
    id: 'post-launch',
    question: 'Do you provide support after launch?',
    answer:
      'Yes. I remain available after launch for bug fixes, content or feature updates, performance checks, and deployment support based on what your project needs.',
  },
];
