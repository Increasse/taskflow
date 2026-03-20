import { forwardRef, type InputHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ className, checked, onCheckedChange, ...props }, ref) => {
        return (
            <input
                type="checkbox"
                ref={ref}
                checked={checked}
                onChange={(e) => onCheckedChange?.(e.target.checked)}
                className={cn(
                    "h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500",
                    "dark:border-gray-600 dark:bg-gray-700 dark:checked:bg-blue-600",
                    className
                )}
                {...props}
            />
        );
    }
);

Checkbox.displayName = 'Checkbox';

export { Checkbox };