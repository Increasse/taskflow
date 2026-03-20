import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import AuthPage from '@/components/pages/AuthPage.tsx';
import AppLayout from '@/components/layout/AppLayout';
import Dashboard from '@/components/pages/DashboardPage.tsx';
import Kanban from '@/components/pages/Kanban.tsx';
import type {JSX} from "react";

function ProtectedRoute({ children }: { children: JSX.Element }) {
    const { user, isLoading } = useAuth();

    if (isLoading) {
        return <div className="min-h-screen flex items-center justify-center">Загрузка...</div>;
    }

    if (!user) {
        return <Navigate to="/auth" replace />;
    }

    return children;
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/auth" element={<AuthPage />} />

                <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="kanban" element={<Kanban />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}