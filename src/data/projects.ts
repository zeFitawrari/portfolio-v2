import carDealerImg from '@/assets/projects/car-dealer.webp';
import netflixCloneImg from '@/assets/projects/netflix-clone.webp';
import youtubeApiImg from '@/assets/projects/youtube-api.webp';

export type ProjectCategory = 'web' | 'mobile';
export type ProjectStatus = 'live' | 'repo' | 'needs-fix' | 'offline';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  published: boolean;
  summary: string;
  details: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  status: ProjectStatus;
  statusNote?: string;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  };
  gradient: [string, string];
  period?: string;
}

export const projects: ProjectItem[] = [
  {
    id: 'car-dealer',
    title: 'AutoHub Addis — Car Dealer',
    category: 'web',
    published: true,
    summary:
      'Interactive car dealership storefront for Addis Ababa with hero showcase, vehicle highlights, and showroom contact details.',
    details:
      'A web storefront built for AutoHub Addis featuring a full-width hero banner, browse navigation, trust highlights, featured vehicles section, and Addis Ababa showroom contact information.',
    tech: ['Web', 'Responsive UI', 'Vercel'],
    liveUrl: 'https://project-5n4hpq5hz-melese-tesfas-projects.vercel.app/',
    status: 'live',
    image: {
      src: carDealerImg,
      width: 800,
      height: 500,
      alt: 'Screenshot of the AutoHub Addis car dealership website hero and features',
    },
    gradient: ['#c25114', '#1e293b'],
  },
  {
    id: 'netflix-clone',
    title: 'Netflix Landing Page Clone',
    category: 'web',
    published: true,
    summary:
      'Streaming landing page replica featuring a hero banner, email signup input, trending movie poster strip, and FAQ section.',
    details:
      'Responsive clone of the Netflix landing page with a dark visual layout, featured title posters under Trending Now, membership highlights, and an interactive FAQ section.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://netflix-znb3.vercel.app/',
    status: 'live',
    image: {
      src: netflixCloneImg,
      width: 800,
      height: 500,
      alt: 'Screenshot of the Netflix landing page clone showing hero banner and movie posters',
    },
    gradient: ['#b91c1c', '#111827'],
  },
  {
    id: 'youtube-api',
    title: 'YouTube API Video Search',
    category: 'web',
    published: false,
    summary:
      'React web application with a clean video search interface connected to the YouTube API.',
    details:
      'Focused single-page React client built for querying and browsing YouTube videos through a minimal centered search bar interface.',
    tech: ['React', 'JavaScript', 'YouTube API'],
    liveUrl: 'https://youtube-api-integration-vplo.vercel.app/',
    status: 'needs-fix',
    statusNote: 'Hidden until the server-side YouTube API function is deployed with a valid key.',
    image: {
      src: youtubeApiImg,
      width: 800,
      height: 500,
      alt: 'Screenshot of the YouTube API Integration video search interface',
    },
    gradient: ['#dc2626', '#1e293b'],
  },
  {
    id: 'food-ordering-system',
    title: 'Food Ordering System',
    category: 'web',
    published: true,
    summary:
      'Full-stack PHP web application with user authentication, menu browsing, cart ordering, order summaries, and an admin panel.',
    details:
      'Server-rendered PHP and database-backed food ordering system including customer login/signup, menu catalog, order placement, purchase detail tracking, and admin sales management.',
    tech: ['PHP', 'JavaScript', 'CSS', 'Full Stack'],
    repoUrl: 'https://github.com/zeFitawrari/food-ordering-system-full-stack',
    status: 'repo',
    gradient: ['#d97706', '#1e1b4b'],
  },
  {
    id: 'crud-app',
    title: 'Full-Stack CRUD App',
    category: 'web',
    published: true,
    summary:
      'TypeScript, Vite, and Tailwind CSS front end paired with a Node.js server and Supabase database migrations.',
    details:
      'Full-stack CRUD application repository combining a Vite + TypeScript + Tailwind CSS client with a custom Node.js server (server.js) and Supabase SQL migrations.',
    tech: ['TypeScript', 'Node.js', 'Tailwind CSS', 'Supabase'],
    repoUrl: 'https://github.com/zeFitawrari/my-render-app',
    status: 'repo',
    gradient: ['#0284c7', '#0f172a'],
  },
  {
    id: 'gym-website',
    title: 'Altius Gym Website',
    category: 'web',
    published: false,
    summary:
      'Fitness center website covering classes, schedule, workout gallery, membership packages, and Addis Ababa contact info.',
    details:
      'Multi-section gym website for Altius Gym in Addis Ababa with navigation across About, Services, Classes, Schedule, Pricing, and Contact.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://gymwebsite-zwp1.vercel.app/',
    status: 'needs-fix',
    statusNote: 'Hidden until missing image assets are fixed on the deployment.',
    gradient: ['#ea580c', '#18181b'],
  },
  {
    id: 'apple-homepage',
    title: 'Apple Homepage (React)',
    category: 'web',
    published: false,
    summary: 'React and Vite project recreating the Apple homepage layout.',
    details:
      'Built with React and Vite to replicate Apple product showcase sections and responsive layout.',
    tech: ['React', 'Vite', 'CSS'],
    liveUrl: 'https://apple-homepage-react-5apr.vercel.app/',
    status: 'needs-fix',
    statusNote: 'Hidden until blank deployment issue is resolved.',
    gradient: ['#334155', '#090d16'],
  },
  {
    id: 'google-meet-clone',
    title: 'Google Meet Clone',
    category: 'web',
    published: false,
    summary:
      'Landing interface modeled after Google Meet with meeting code entry and shareable link prompt.',
    details:
      'Static front-end recreation of the Google Meet entry page with navigation links, join-by-code input, and new meeting prompt.',
    tech: ['HTML', 'CSS'],
    liveUrl: 'https://google-meet-ezm6.vercel.app/',
    status: 'needs-fix',
    statusNote: 'Hidden until stylesheet and image paths are fixed.',
    gradient: ['#2563eb', '#1e293b'],
  },
  {
    id: 'mobile-todo-apps',
    title: 'To-Do Mobile Apps',
    category: 'mobile',
    published: true,
    summary:
      'Cross-platform task management mobile applications built with Flutter and React Native.',
    details:
      'Mobile To-Do applications built between 2024 and 2026 using Flutter and React Native. Public demo links are not published yet.',
    tech: ['Flutter', 'React Native'],
    status: 'offline',
    statusNote: 'Public repository or store link not published yet.',
    period: '2024 – 2026',
    gradient: ['#0d9488', '#0f172a'],
  },
  {
    id: 'mobile-exam-apps',
    title: 'Exam System Mobile Apps',
    category: 'mobile',
    published: true,
    summary:
      'Cross-platform mobile exam applications built with Flutter and React Native.',
    details:
      'Mobile exam system applications built between 2024 and 2026 using Flutter and React Native. Public demo links are not published yet.',
    tech: ['Flutter', 'React Native'],
    status: 'offline',
    statusNote: 'Public repository or store link not published yet.',
    period: '2024 – 2026',
    gradient: ['#7c3aed', '#0f172a'],
  },
];
