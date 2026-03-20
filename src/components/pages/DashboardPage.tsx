import { useAuth } from '@/hooks/useAuth';
import { useTasks } from '@/hooks/useTasks';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import {useEffect, useState} from 'react';
import {TaskItem} from "@/components/ui/TaskItem.tsx";
import {useProjectsStore} from "@/store/projectsStore.ts";
import { useTaskFilterStore } from '@/store/taskFilterStore';
import {cn} from "@/lib/utils.ts";
import type {Task} from "@/types/task.ts";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const { tasks, addTask, toggleStatus, deleteTask } = useTasks();
    const { activeProjectId } = useProjectsStore();
    const { filter, setFilter } = useTaskFilterStore();

    const [newTaskTitle, setNewTaskTitle] = useState('');

    useEffect(() => {
        setFilter('all');
    }, [activeProjectId, setFilter]);

    const handleAddTask = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        addTask(newTaskTitle.trim());
        setNewTaskTitle('');
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTask(e as never);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-950">

            <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold">
                            TF
                        </div>
                        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                            TaskFlow
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 dark:text-gray-300 hidden sm:block">
              {user?.username}
            </span>
                        <Button variant="outline" size="sm" onClick={logout}>
                            Выйти
                        </Button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <h2 className="text-3xl font-bold mb-2">
                    Добрый день, {user?.username}
                </h2>

                <div className="mb-6 flex flex-wrap gap-3">
                    <button
                        onClick={() => setFilter('all')}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                            filter === 'all'
                                ? "bg-blue-600 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                        )}
                    >
                        Все задачи
                    </button>

                    <button
                        onClick={() => setFilter('completed')}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                            filter === 'completed'
                                ? "bg-green-600 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                        )}
                    >
                        Выполненные
                    </button>

                    <button
                        onClick={() => setFilter('upcoming')}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                            filter === 'upcoming'
                                ? "bg-amber-600 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                        )}
                    >
                        Предстоящие
                    </button>
                </div>

                {activeProjectId !== 'all' ? (
                    <form onSubmit={handleAddTask} className="mb-10 flex gap-3 max-w-2xl">
                        <Input
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Что нужно сделать? (Enter для добавления)"
                            className="flex-1"
                        />
                        <Button type="submit" disabled={!newTaskTitle.trim()}>
                            <Plus className="w-4 h-4 mr-2" />
                            Добавить
                        </Button>
                    </form>
                ) : (
                    <div className="mb-10 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg text-center text-gray-600 dark:text-gray-400">
                        Выберите конкретный проект в боковой панели, чтобы добавлять задачи
                    </div>
                )}

                <div className="space-y-3">
                    {tasks.length === 0 ? (
                        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                            <p className="text-lg">Пока задач нет</p>
                            <p>Добавьте первую задачу выше ↑</p>
                        </div>
                    ) : (
                        tasks.map((task: Task) => (
                            <TaskItem
                                key={task.id}
                                task={task}
                                onToggle={(id) => toggleStatus(id)}
                                onDelete={deleteTask}
                            />
                        ))
                    )}
                </div>
            </main>
        </div>
    );
}