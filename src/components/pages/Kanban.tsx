import { DragDropContext, Droppable, Draggable, type DropResult } from '@hello-pangea/dnd';
import { useTasks } from '@/hooks/useTasks';
import { useProjectsStore } from '@/store/projectsStore';
import type { Task, ColumnType } from '@/types/task';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const COLUMNS: { id: ColumnType; title: string; bg: string }[] = [
    { id: 'todo',        title: 'To Do',        bg: 'bg-gray-100 dark:bg-gray-800/50' },
    { id: 'in-progress', title: 'In Progress',  bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { id: 'review',      title: 'Review',       bg: 'bg-yellow-50 dark:bg-yellow-950/30' },
    { id: 'done',        title: 'Done',         bg: 'bg-green-50 dark:bg-green-950/30' },
];

export default function Kanban() {
    const { tasks, updateTask, addTask } = useTasks();
    const { activeProjectId, projects } = useProjectsStore();

    const projectName = activeProjectId && activeProjectId !== 'all'
        ? projects.find(p => p.id === activeProjectId)?.name || 'Проект'
        : 'Все задачи';

    const projectTasks = activeProjectId && activeProjectId !== 'all'
        ? tasks.filter(t => t.projectId === activeProjectId)
        : tasks;

    const columns = COLUMNS.reduce((acc, col) => {
        acc[col.id] = projectTasks.filter(t => t.status === col.id);
        return acc;
    }, {} as Record<ColumnType, Task[]>);

    const onDragEnd = (result: DropResult) => {
        const { source, destination } = result;

        if (!destination) return;
        if (source.droppableId === destination.droppableId && source.index === destination.index) return;

        const sourceCol = source.droppableId as ColumnType;
        const destCol = destination.droppableId as ColumnType;

        const task = columns[sourceCol][source.index];

        updateTask(task.id, { status: destCol });
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Kanban — {projectName}
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Перетаскивайте задачи между колонками
                </p>
            </div>

            <DragDropContext onDragEnd={onDragEnd}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {COLUMNS.map(column => (
                        <div
                            key={column.id}
                            className={cn(
                                "rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden flex flex-col",
                                "bg-white dark:bg-gray-900 shadow-sm min-h-[500px]"
                            )}
                        >
                            <div className={cn("px-5 py-4 font-semibold text-lg border-b flex justify-between items-center", column.bg)}>
                                <span>{column.title}</span>
                                <span className="text-sm font-normal text-gray-500 dark:text-gray-400">
                  {columns[column.id].length}
                </span>
                            </div>

                            <Droppable droppableId={column.id}>
                                {(provided, snapshot) => (
                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className={cn(
                                            "flex-1 p-4 space-y-4 overflow-y-auto transition-colors",
                                            snapshot.isDraggingOver && "bg-blue-50/50 dark:bg-blue-950/20"
                                        )}
                                    >
                                        {columns[column.id].map((task, index) => (
                                            <Draggable key={task.id} draggableId={task.id} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className={cn(
                                                            "p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700",
                                                            "cursor-grab active:cursor-grabbing transition-shadow",
                                                            snapshot.isDragging && "shadow-xl ring-2 ring-blue-500/50"
                                                        )}
                                                    >
                                                        <div className="font-medium mb-1">{task.title}</div>
                                                        {task.description && (
                                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                                                                {task.description}
                                                            </p>
                                                        )}
                                                        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                                                            <span>{task.projectName}</span>
                                                            {task.dueDate && (
                                                                <span className={new Date(task.dueDate) < new Date() ? "text-red-600" : ""}>
                                  {new Date(task.dueDate).toLocaleDateString('ru-RU')}
                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>

                            {activeProjectId !== 'all' ? (
                                <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                                    <Button
                                        variant="ghost"
                                        className="w-full justify-start text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                        onClick={() => {
                                            const title = prompt('Название новой задачи:');
                                            if (title?.trim()) {
                                                addTask(title.trim(), { status: column.id });
                                            }
                                        }}
                                    >
                                        <Plus className="h-4 w-4 mr-2" />
                                        Добавить задачу
                                    </Button>
                                </div>
                            ) : (
                                <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-b-lg text-center text-gray-600 dark:text-gray-400">
                                    Выберите конкретный проект в боковой панели, чтобы добавлять задачи
                                </div>
                            )}

                        </div>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
}