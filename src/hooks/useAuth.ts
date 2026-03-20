import { useState, useEffect } from 'react';
import type {User, AuthState} from '@/types/auth';

const USERS_STORAGE_KEY = 'taskflow_users';
const CURRENT_USER_KEY = 'taskflow_current_user';

async function hashPassword(password: string): Promise<string> {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hash = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hash))
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
}

export function useAuth(): AuthState {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadUser = () => {
            try {
                const saved = localStorage.getItem(CURRENT_USER_KEY);
                if (saved) {
                    setUser(JSON.parse(saved) as User);
                }
            } catch (err) {
                console.error('Ошибка загрузки пользователя', err);
            } finally {
                setIsLoading(false);
            }
        };

        loadUser();
    }, []);

    const getUsers = (): User[] => {
        try {
            const data = localStorage.getItem(USERS_STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    };

    const saveUsers = (users: User[]) => {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
    };

    const login = async (username: string, password: string): Promise<boolean> => {
        setError(null);
        const users = getUsers();
        const foundUser = users.find(u => u.username === username);

        if (!foundUser) {
            setError('Пользователь не найден');
            return false;
        }

        const hashedInput = await hashPassword(password);
        if (hashedInput !== foundUser.passwordHash) {
            setError('Неверный пароль');
            return false;
        }

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
        setUser(foundUser);
        return true;
    };

    const register = async (username: string, password: string): Promise<boolean> => {
        setError(null);
        const users = getUsers();

        if (users.some(u => u.username === username)) {
            setError('Пользователь уже существует');
            return false;
        }

        if (password.length < 6) {
            setError('Пароль должен быть не менее 6 символов');
            return false;
        }

        const hash = await hashPassword(password);
        const newUser: User = {
            id: crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2),
            username,
            passwordHash: hash,
            createdAt: new Date().toISOString(),
        };

        const updatedUsers = [...users, newUser];
        saveUsers(updatedUsers);

        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
        setUser(newUser);
        return true;
    };

    const logout = () => {
        localStorage.removeItem(CURRENT_USER_KEY);
        setUser(null);
        setError(null);
    };

    return { user, isLoading, error, login, register, logout };
}