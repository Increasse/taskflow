import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { X } from 'lucide-react';
import type { Task } from '@/types/task';
import { Textarea } from '@/components/ui/Textarea';

interface Props {
    task: Task;
    isOpen: boolean;
    onClose: () => void;
    onSave: (description: string) => void;
}

export default function TaskDescriptionModal({ task, isOpen, onClose, onSave }: Props) {
    const [description, setDescription] = useState(task.description || '');

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(description.trim());
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">

                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {task.title}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <div className="p-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Описание задачи
                    </label>
                    <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Введите подробное описание задачи..."
                        rows={8}
                        className="w-full resize-none"
                    />
                </div>

                <div className="px-6 py-5 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
                    <Button variant="outline" onClick={onClose}>
                        Отмена
                    </Button>
                    <Button onClick={handleSave}>
                        Сохранить описание
                    </Button>
                </div>
            </div>
        </div>
    );
}