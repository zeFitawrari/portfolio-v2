import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { THEME_STORAGE_KEY } from '@/data/site';

export type Theme = 'dark' | 'light';
export type ProjectFilter = 'all' | 'web' | 'mobile';

interface UIState {
  theme: Theme;
  mobileMenuOpen: boolean;
  activeSection: string;
  projectFilter: ProjectFilter;
  selectedProjectId: string | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
  setActiveSection: (sectionId: string) => void;
  setProjectFilter: (filter: ProjectFilter) => void;
  setSelectedProjectId: (projectId: string | null) => void;
}

export function applyThemeToDocument(theme: Theme): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.classList.toggle('dark', theme === 'dark');
  root.classList.toggle('light', theme === 'light');
  root.style.colorScheme = theme;
}

function getInitialTheme(): Theme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.dataset.theme;
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }
  return 'dark';
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: getInitialTheme(),
      mobileMenuOpen: false,
      activeSection: 'hero',
      projectFilter: 'all',
      selectedProjectId: null,
      setTheme: (theme) => {
        applyThemeToDocument(theme);
        set({ theme });
      },
      toggleTheme: () => {
        const next: Theme = get().theme === 'dark' ? 'light' : 'dark';
        applyThemeToDocument(next);
        set({ theme: next });
      },
      setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
      toggleMobileMenu: () =>
        set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
      setActiveSection: (activeSection) => set({ activeSection }),
      setProjectFilter: (projectFilter) => set({ projectFilter }),
      setSelectedProjectId: (selectedProjectId) => set({ selectedProjectId }),
    }),
    {
      name: THEME_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ theme: state.theme }),
      skipHydration: true,
    }
  )
);

export const useTheme = () => useUIStore((s) => s.theme);
export const useToggleTheme = () => useUIStore((s) => s.toggleTheme);
export const useMobileMenuOpen = () => useUIStore((s) => s.mobileMenuOpen);
export const useSetMobileMenuOpen = () => useUIStore((s) => s.setMobileMenuOpen);
export const useToggleMobileMenu = () => useUIStore((s) => s.toggleMobileMenu);
export const useActiveSection = () => useUIStore((s) => s.activeSection);
export const useSetActiveSection = () => useUIStore((s) => s.setActiveSection);
export const useProjectFilter = () => useUIStore((s) => s.projectFilter);
export const useSetProjectFilter = () => useUIStore((s) => s.setProjectFilter);
export const useSelectedProjectId = () => useUIStore((s) => s.selectedProjectId);
export const useSetSelectedProjectId = () =>
  useUIStore((s) => s.setSelectedProjectId);
