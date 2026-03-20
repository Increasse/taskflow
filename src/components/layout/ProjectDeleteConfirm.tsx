import {Button} from '@/components/ui/Button';
import {X} from 'lucide-react';

interface Props {
    isOpen: boolean;
    projectName: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export default function ProjectDeleteConfirm({
                                                 isOpen,
                                                 projectName,
                                                 onConfirm,
                                                 onCancel,
                                             }: Props) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div
                className="bg-white dark:bg-gray-900 rounded-xl max-w-md w-full shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Удалить проект?
                    </h3>
                    <button
                        onClick={onCancel}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                    >
                        <X className="h-6 w-6"/>
                    </button>
                </div>

                <div className="p-6">
                    <p className="text-gray-700 dark:text-gray-300 mb-2">
                        Вы собираетесь удалить проект <strong
                        className="text-red-600 dark:text-red-400">{projectName}</strong>.
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Это действие также удалит <strong>все задачи</strong> внутри проекта.
                        Отменить будет невозможно.
                    </p>
                </div>

                <div className="px-6 py-5 border-t border-gray-200 dark:border-gray-700 flex justify-end gap-3">
                    <Button variant="outline" onClick={onCancel}>
                        Отмена
                    </Button>
                    <Button
                        variant="destructive"
                        onClick={onConfirm}
                    >
                        Удалить проект и задачи
                    </Button>
                </div>
            </div>
        </div>
    );
}