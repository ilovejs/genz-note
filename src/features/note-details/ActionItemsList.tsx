import React from 'react';
import { IonIcon } from '@ionic/react';
import { checkbox } from 'ionicons/icons';

interface ActionItem {
    id: string;
    text: string;
    completed: boolean;
}

interface ActionItemsListProps {
    items: ActionItem[];
    onToggle: (id: string) => void;
}

export const ActionItemsList: React.FC<ActionItemsListProps> = ({ items, onToggle }) => {
    return (
        <div className="mb-6">
            <h3 className="text-lg font-black uppercase mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-neo-orange border-2 border-black flex items-center justify-center rounded">
                    <IonIcon icon={checkbox} size="small" />
                </span>
                Action Items
            </h3>
            <div className="space-y-3">
                {items.map((item) => (
                    <div
                        key={item.id}
                        onClick={() => onToggle(item.id)}
                        className={`
              group items-start flex gap-3 p-3 rounded-xl border-2 border-black cursor-pointer transition-all
              ${item.completed ? 'bg-gray-200 opacity-60' : 'bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-0.5 hover:translate-x-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:translate-y-0 active:shadow-none'}
            `}
                    >
                        <div className={`
              w-6 h-6 mt-0.5 rounded border-2 border-black flex items-center justify-center shrink-0 transition-colors
              ${item.completed ? 'bg-black' : 'bg-white group-hover:bg-neo-blue'}
            `}>
                            {item.completed && <IonIcon icon={checkbox} className="text-white text-lg" />}
                        </div>
                        <span className={`text-sm font-bold ${item.completed ? 'line-through text-gray-500' : 'text-black'}`}>
                            {item.text}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};
