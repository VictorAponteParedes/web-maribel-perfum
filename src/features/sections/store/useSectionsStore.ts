import { create } from 'zustand';
import { WebSection } from '../types/section.types';
import { sectionsService } from '../services/sections.service';

interface SectionsState {
  sections: WebSection[];
  hasLoaded: boolean;
  isLoading: boolean;
  error: string | null;
  fetchSections: (force?: boolean) => Promise<void>;
}

export const useSectionsStore = create<SectionsState>((set, get) => ({
  sections: [],
  hasLoaded: false,
  isLoading: false,
  error: null,

  fetchSections: async (force = false) => {
    if (!force && (get().hasLoaded || get().isLoading)) return;

    set({ isLoading: true, error: null });
    try {
      const items = await sectionsService.fetchActiveSections();
      set({ sections: items, hasLoaded: true, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Error al cargar secciones';
      set({ error: message, isLoading: false });
    }
  },
}));
