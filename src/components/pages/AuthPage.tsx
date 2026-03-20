import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth.ts';
import { Button } from '@/components/ui/Button.tsx';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card.tsx';
import { Input } from '@/components/ui/Input.tsx';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
    const { login, register, error: authError, user } = useAuth();
    const navigate = useNavigate(); // ← для перенаправления

    const [mode, setMode] = useState<'login' | 'register'>('login');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [formError, setFormError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Если пользователь уже залогинен — сразу кидаем на главную
    useEffect(() => {
        if (user) {
            navigate('/', { replace: true });
        }
    }, [user, navigate]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setFormError(null);
        setSuccessMessage(null);
        setIsSubmitting(true);

        try {
            const success = mode === 'login'
                ? await login(username.trim(), password)
                : await register(username.trim(), password);

            if (success) {
                if (mode === 'register') {
                    setSuccessMessage('Регистрация успешна! Сейчас вы будете перенаправлены...');
                }
            } else {
                setFormError(authError);
            }
        } catch (err) {
            setFormError('Ошибка при обработке запроса');
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleMode = () => {
        setMode(prev => prev === 'login' ? 'register' : 'login');
        setFormError(null);
        setSuccessMessage(null);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-12">
            <Card className="w-full max-w-md shadow-xl">
                <CardHeader className="space-y-1 text-center">
                    <CardTitle className="text-2xl font-bold">
                        {mode === 'login' ? 'Вход в TaskFlow' : 'Создать аккаунт'}
                    </CardTitle>
                    <CardDescription>
                        {mode === 'login'
                            ? 'Введите данные для входа'
                            : 'Зарегистрируйтесь, чтобы начать использовать приложение'}
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <Input
                            label="Логин / имя пользователя"
                            type="text"
                            value={username}
                            onChange={e => setUsername(e.target.value)}
                            placeholder="ivanov"
                            required
                            autoFocus
                            autoComplete="username"
                        />

                        <Input
                            label="Пароль"
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
                            required
                            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                        />

                        {successMessage && (
                            <div className="text-sm text-green-600 dark:text-green-400 text-center font-medium">
                                {successMessage}
                            </div>
                        )}

                        {(formError || authError) && (
                            <div className="text-sm text-red-600 dark:text-red-400 text-center">
                                {formError || authError}
                            </div>
                        )}

                        <Button
                            type="submit"
                            variant="primary"
                            size="lg"
                            className="w-full"
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? 'Обработка...'
                                : mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm">
                        {mode === 'login'
                            ? 'Ещё нет аккаунта?'
                            : 'Уже есть аккаунт?'}
                        {' '}
                        <button
                            type="button"
                            onClick={toggleMode}
                            className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400 dark:hover:text-blue-300 underline-offset-4 hover:underline"
                        >
                            {mode === 'login' ? 'Зарегистрироваться' : 'Войти'}
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}