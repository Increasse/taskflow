import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';
import { Trash2 } from 'lucide-react';
import type { Task } from '@/types/task';
import { cn } from '@/lib/utils';
import { useProjectsStore } from '@/store/projectsStore';

interface TaskItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <div
            className={cn(
                "flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700",
                task.status === 'done' && "opacity-70 bg-gray-50 dark:bg-gray-900"
            )}
        >
            <Checkbox
                checked={task.status === 'done'}
                onCheckedChange={() => onToggle(task.id)}
            />

            <div className="flex-1 min-w-0">
                <p
                    className={cn(
                        "font-medium text-gray-900 dark:text-gray-100",
                        task.status === 'done' && "line-through text-gray-500 dark:text-gray-400"
                    )}
                >
                    {task.title}
                </p>

                <div className="flex items-center gap-2 mt-1">
                    <div className={cn(
                        "h-2 w-2 rounded-full",
                        task.projectId ? `bg-${useProjectsStore.getState().projects.find(p => p.id === task.projectId)?.color || 'gray-400'}` : 'bg-gray-400'
                    )} />
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        {task.projectName}
                    </p>
                </div>

                {task.createdAt && (
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        {new Date(task.createdAt).toLocaleString('ru-RU', {
                            day: 'numeric',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit'
                        })}
                    </p>
                )}
            </div>

            <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task.id)}
                className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
            >
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
    );
}