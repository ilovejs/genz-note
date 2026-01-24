import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface NeoCardProps extends React.HTMLAttributes<HTMLDivElement> {
    color?: 'yellow' | 'pink' | 'blue' | 'lime' | 'orange' | 'purple' | 'white';
    className?: string;
    children: React.ReactNode;
}

const colorMap = {
    yellow: 'bg-neo-yellow',
    pink: 'bg-neo-pink',
    blue: 'bg-neo-blue',
    lime: 'bg-neo-lime',
    orange: 'bg-neo-orange',
    purple: 'bg-neo-purple',
    white: 'bg-white',
};

export const NeoCard: React.FC<NeoCardProps> = ({
    color = 'white',
    className,
    children,
    ...props
}) => {
    return (
        <div
            className={twMerge(
                clsx(
                    colorMap[color],
                    'rounded-xl border-4 border-black shadow-hard relative overflow-hidden',
                    className
                )
            )}
            {...props}
        >
            {children}
        </div>
    );
};
