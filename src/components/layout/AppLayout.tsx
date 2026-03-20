import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/hooks/useAuth';

export default function AppLayout() {
    const { logout } = useAuth();

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar onLogout={logout} />

            <div className="flex-1 flex flex-col overflow-hidden">
                <main className="flex-1 overflow-y-auto bg-gray-50 dark:bg-gray-950">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}