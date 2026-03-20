export type TaskStatus = 'todo' | 'in-progress' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent' | undefined;

export type ColumnType = 'todo' | 'in-progress' | 'review' | 'done';

export interface Task {
    id: string;
    title: string;
    description?: string;
    status: ColumnType;
    projectId?: string;
    createdAt: string;
    updatedAt: string;
    dueDate?: string;
    priority?: 'low' | 'medium' | 'high';
    projectName?: string;
}