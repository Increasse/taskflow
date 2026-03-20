import { useState } from 'react';
import {Plus, LogOut, Settings, Trash2, LayoutGrid} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import { useProjectsStore } from '@/store/projectsStore';
import { useAuth } from '@/hooks/useAuth';
import ProjectCreateModal from '@/components/layout/ProjectCreateModal';
import ProjectDeleteConfirm from '@/components/layout/ProjectDeleteConfirm';
import { SidebarLink } from '@/components/layout/SidebarLink';

export default function Sidebar() {
    const { logout } = useAuth();
    const { projects, activeProjectId, setActiveProject } = useProjectsStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; name: string } | null>(null);

    const handleDeleteConfirm = () => {
        if (deleteConfirm) {
            useProjectsStore.getState().deleteProject(deleteConfirm.id);
            setDeleteConfirm(null);
        }
    };

    return (
        <>
            <aside
                className={cn(
                    "w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800",
                    "flex flex-col h-screen overflow-hidden fixed lg:relative z-30"
                )}
            >
                <div className="p-6 border-b border-gray-200 dark:border-gray-800">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            T
                        </div>
                        TaskFlow
                    </h2>
                </div>

                <nav className="flex-1 px-3 py-6 overflow-y-auto">
                    <div className="mb-8">
                        <div className="flex items-center justify-between px-3 mb-3">
                            <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                                Проекты
                            </h3>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => setIsModalOpen(true)}
                                title="Создать новый проект"
                            >
                                <Plus className="h-4 w-4" />
                            </Button>
                        </div>

                        <div className="space-y-1">
                            {projects.map((project) => (
                                <div
                                    key={project.id}
                                    className={cn(
                                        "group relative flex items-center justify-between gap-2 px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer",
                                        activeProjectId === project.id
                                            ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 font-medium"
                                            : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                                    )}
                                    onClick={() => setActiveProject(project.id)}
                                >
                                    <div className="flex items-center gap-3 flex-1">
                                        <div
                                            className={cn(
                                                "h-3 w-3 rounded-full flex-shrink-0",
                                                project.color ? `bg-${project.color}` : 'bg-gray-400'
                                            )}
                                        />
                                        <span className="truncate">{project.name}</span>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setDeleteConfirm({ id: project.id, name: project.name });
                                        }}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                                        title="Удалить проект"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            ))}

                            {projects.length === 0 && (
                                <div className="px-3 py-6 text-sm text-gray-500 dark:text-gray-400 italic text-center">
                                    Нет проектов. Создайте первый!
                                </div>
                            )}
                        </div>
                    </div>
                </nav>

                <div className="p-4 border-t border-gray-200 dark:border-gray-800 mt-auto">
                    <div className="space-y-1">
                        <SidebarLink
                            icon={<LayoutGrid className="h-5 w-5" />}
                            label="Kanban-доска"
                            to="/kanban"
                        />
                        <SidebarLink
                            icon={<LayoutGrid className="h-5 w-5" />}
                            label="Описание задач"
                            to="/"
                        />
                        <button
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
                        >
                            <Settings className="h-5 w-5" />
                            Настройки
                        </button>

                        <button
                            onClick={logout}
                            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30 transition-colors"
                        >
                            <LogOut className="h-5 w-5" />
                            Выйти
                        </button>
                    </div>
                </div>
            </aside>

            <ProjectCreateModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

            {deleteConfirm && (
                <ProjectDeleteConfirm
                    isOpen={!!deleteConfirm}
                    projectName={deleteConfirm.name}
                    onConfirm={handleDeleteConfirm}
                    onCancel={() => setDeleteConfirm(null)}
                />
            )}
        </>
    );
}