import React from 'react';
import { IonIcon } from '@ionic/react';
import { briefcase, school, colorPalette, person, grid } from 'ionicons/icons';

const categories = [
    { name: 'Work', icon: briefcase, color: 'bg-neo-lime' },
    { name: 'Study', icon: school, color: 'bg-neo-orange' },
    { name: 'Creative', icon: colorPalette, color: 'bg-neo-purple', text: 'text-white' },
    { name: 'Personal', icon: person, color: 'bg-white' },
    { name: 'More', icon: grid, color: 'bg-neo-pink', text: 'text-white' },
];

export const CategoryRail: React.FC = () => {
    return (
        <div className="mb-8">
            <h3 className="text-black text-2xl font-black tracking-tight px-4 mb-3 uppercase">Categories</h3>
            <div className="flex overflow-x-auto gap-3 px-4 no-scrollbar pb-4">
                {categories.map((cat) => (
                    <div
                        key={cat.name}
                        className={`flex flex-col items-center justify-center gap-1 p-3 ${cat.color} rounded-lg border-3 border-black shadow-hard shrink-0 w-24 h-24 transition-transform active:scale-95 cursor-pointer`}
                    >
                        <IonIcon icon={cat.icon} className={`text-3xl ${cat.text || 'text-black'}`} />
                        <span className={`font-bold text-sm uppercase ${cat.text || 'text-black'}`}>{cat.name}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
