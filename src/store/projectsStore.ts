import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { useTasksStore } from './tasksStore';

export interface Project {
    id: string;
    name: string;
    color?: string;
    createdAt: string;
}

interface ProjectsState {
    projects: Project[];
    activeProjectId: string | undefined;
    addProject: (name: string, color?: string) => void;
    setActiveProject: (id: string | undefined) => void;
    deleteProject: (id: string) => void;
}

export const useProjectsStore = create<ProjectsState>()(
    persist(
        (set, get) => ({
            projects: [],
            activeProjectId: undefined,

            addProject: (name, color = 'blue-600') => {
                const newProject = {
                    id: uuidv4(),
                    name: name.trim(),
                    color,
                    createdAt: new Date().toISOString(),
                };
                set((state) => ({
                    projects: [...state.projects, newProject],
                    activeProjectId: newProject.id,
                }));
            },

            setActiveProject: (id) => set({ activeProjectId: id }),

            deleteProject: (id) => {
                if (id === 'all') return;
                get();
                // Удаляем все задачи этого проекта
                useTasksStore.setState((stateTasks) => ({
                    tasks: stateTasks.tasks.filter(t => t.projectId !== id),
                }));

                // Удаляем проект и сбрасываем активный, если удаляли текущий
                set((state) => ({
                    projects: state.projects.filter(p => p.id !== id),
                    activeProjectId: state.activeProjectId === id ? undefined : state.activeProjectId,
                }));
            },
        }),
        {
            name: 'taskflow-projects',
        }
    )
);