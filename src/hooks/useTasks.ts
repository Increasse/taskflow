import { useEffect } from 'react';
import { useAuth } from './useAuth';
import { useTasksStore } from '@/store/tasksStore';
import { useProjectsStore } from '@/store/projectsStore';
import { useTaskFilterStore } from '@/store/taskFilterStore';
import type {Task} from '@/types/task';

export function useTasks() {
    const { user } = useAuth();
    const { activeProjectId } = useProjectsStore();
    const { filter } = useTaskFilterStore();

    const {
        tasks: allTasks,
        addTask: addToStore,
        updateTask,
        deleteTask,
        toggleStatus,
    } = useTasksStore();

    const STORAGE_KEY = user?.id
        ? `taskflow-tasks-${user.id}`
        : 'taskflow-tasks-guest';

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                const parsed = JSON.parse(saved) as Task[];
                useTasksStore.setState({ tasks: parsed });
            } catch (err) {
                console.error('Ошибка загрузки задач', err);
                useTasksStore.setState({ tasks: [] });
            }
        } else {
            useTasksStore.setState({ tasks: [] });
        }
    }, [STORAGE_KEY]);

    // Автосохранение
    useEffect(() => {
        if (!STORAGE_KEY) return;

        const unsubscribe = useTasksStore.subscribe((state) => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
        });

        return () => unsubscribe();
    }, [STORAGE_KEY]);

    // Фильтр по проекту
    let filtered = allTasks;
    if (activeProjectId && activeProjectId !== 'all') {
        filtered = filtered.filter(t => t.projectId === activeProjectId);
    }

    // Фильтр по статусу/времени
    switch (filter) {
        case 'completed':
            filtered = filtered.filter(t => t.status === 'done');
            break;

        case 'upcoming': {
            filtered = filtered.filter(t => t.status !== 'done');
            break;
        }

        case 'all':
        default:
            break;
    }

    const addTask = (title: string, options: Partial<Omit<Task, 'id' | 'createdAt' | 'updatedAt'>> = {}) => {
        if (activeProjectId === 'all' || !activeProjectId) {
            console.warn('Добавление задач запрещено при выборе "Все задачи"');
            return;
        }

        addToStore(title, {
            ...options,
            projectId: activeProjectId,
        });
    };

    const tasksWithProject = filtered.map(task => {
        const projectName = task.projectId
            ? useProjectsStore.getState().projects.find(p => p.id === task.projectId)?.name || 'Без проекта'
            : 'Без проекта';

        return {
            ...task,
            projectName,
        };
    });

    return {
        tasks: tasksWithProject,
        allTasks,
        addTask,
        updateTask,
        deleteTask,
        toggleStatus,
    };
}