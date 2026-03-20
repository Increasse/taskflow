import { NavLink } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface SidebarLinkProps {
    icon: React.ReactNode;
    label: string;
    to: string;
    active?: boolean;
}

export function SidebarLink({ icon, label, to, active = false }: SidebarLinkProps) {
    return (
        <NavLink
            to={to}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                    (isActive || active)
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 font-medium"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                )
            }
        >
            {icon}
            {label}
        </NavLink>
    );
}