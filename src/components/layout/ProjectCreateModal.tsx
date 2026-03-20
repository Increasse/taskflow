import { useState } from 'react';
import { useProjectsStore } from '@/store/projectsStore';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { X } from 'lucide-react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectCreateModal({ isOpen, onClose }: Props) {
    const [name, setName] = useState('');
    const addProject = useProjectsStore((s) => s.addProject);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;
        addProject(name.trim());
        setName('');
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-900 rounded-xl w-full max-w-md shadow-2xl">
                <div className="p-5 border-b dark:border-gray-800 flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Новый проект</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    <div>
                        <label className="block text-sm font-medium mb-1.5">
                            Название
                        </label>
                        <Input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Например: Рабочие задачи"
                            autoFocus
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Отмена
                        </Button>
                        <Button type="submit" disabled={!name.trim()}>
                            Создать
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}