import { create } from 'zustand';

export type TaskFilter = 'all' | 'completed' | 'upcoming';

interface TaskFilterState {
    filter: TaskFilter;
    setFilter: (filter: TaskFilter) => void;
    resetFilter: () => void;
}

export const useTaskFilterStore = create<TaskFilterState>((set) => ({
    filter: 'all',
    setFilter: (filter) => set({ filter }),
    resetFilter: () => set({ filter: 'all' }),
}));