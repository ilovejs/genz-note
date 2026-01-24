import React from 'react';
import { IonIcon } from '@ionic/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'icon';
    icon?: string; // Ionic icon name
    className?: string;
}

export const NeoButton: React.FC<NeoButtonProps> = ({
    variant = 'primary',
    icon,
    className,
    children,
    ...props
}) => {
    const baseStyles = "border-black font-bold transition-all active:translate-x-[2px] active:translate-y-[2px] active:shadow-none flex items-center justify-center";

    const variants = {
        primary: "bg-neo-lime text-black border-4 rounded-xl shadow-hard-lg hover:rotate-2",
        secondary: "bg-white text-black border-2 rounded-lg shadow-hard-sm hover:bg-black hover:text-white",
        icon: "bg-white text-black border-3 rounded-xl shadow-hard-sm hover:bg-neo-yellow size-14"
    };

    return (
        <button
            className={twMerge(clsx(baseStyles, variants[variant], className))}
            {...props}
        >
            {icon && <IonIcon icon={icon} className="text-3xl" />}
            {children}
        </button>
    );
};
