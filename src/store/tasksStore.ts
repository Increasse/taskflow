import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

import type {Task} from '@/types/task';

interface TasksState {
    tasks: Task[];
    addTask: (title: string, options?: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>>) => void;
    updateTask: (id: string, updates: Partial<Task>) => void;
    deleteTask: (id: string) => void;
    toggleStatus: (id: string) => void;
    getTodayTasks: () => Task[];
    getOverdueTasks: () => Task[];
}

export const useTasksStore = create<TasksState>()(
    persist(
        (set, get) => ({
            tasks: [],

            addTask: (title, options = {}) => {
                const now = new Date().toISOString();
                const newTask: Task = {
                    id: uuidv4(),
                    title: title.trim(),
                    status: 'todo',
                    createdAt: now,
                    updatedAt: now,
                    ...options,
                };

                set((state) => ({
                    tasks: [...state.tasks, newTask],
                }));
            },

            updateTask: (id, updates) => {
                const now = new Date().toISOString();
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? { ...task, ...updates, updatedAt: now }
                            : task
                    ),
                }));
            },

            deleteTask: (id) => {
                set((state) => ({
                    tasks: state.tasks.filter((task) => task.id !== id),
                }));
            },

            toggleStatus: (id: string) => {
                set((state) => ({
                    tasks: state.tasks.map((task) =>
                        task.id === id
                            ? {
                                ...task,
                                status: task.status === 'done' ? 'todo' : 'done',
                                updatedAt: new Date().toISOString(),
                            }
                            : task
                    ),
                }));
            },

            getTodayTasks: () => {
                const today = new Date().toISOString().split('T')[0];
                return get().tasks.filter(
                    (t) => t.dueDate?.startsWith(today) || !t.dueDate
                );
            },

            getOverdueTasks: () => {
                const now = new Date();
                return get().tasks.filter(
                    (t) =>
                        t.dueDate &&
                        new Date(t.dueDate) < now &&
                        t.status !== 'done'
                );
            },
        }),
        {
            name: 'taskflow-tasks',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ tasks: state.tasks }),
        }
    )
);