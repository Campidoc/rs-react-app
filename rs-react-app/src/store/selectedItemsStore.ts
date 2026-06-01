import { create } from 'zustand';

interface SelectedItemsStore {
  selectedIds: number[];
  addItem: (id: number) => void;
  removeItem: (id: number) => void;
  toggleItem: (id: number) => void;
  clearAll: () => void;
}

export const useSelectedItemsStore = create<SelectedItemsStore>((set) => ({
  selectedIds: [],
  
  addItem: (id) =>
    set((state) => ({
      selectedIds: [...state.selectedIds, id],
    })),
    
  removeItem: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.filter((itemId) => itemId !== id),
    })),
    
  toggleItem: (id) =>
    set((state) => ({
      selectedIds: state.selectedIds.includes(id)
        ? state.selectedIds.filter((itemId) => itemId !== id)
        : [...state.selectedIds, id],
    })),
    
  clearAll: () => set({ selectedIds: [] }),
}));