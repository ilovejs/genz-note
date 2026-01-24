import React from 'react';
import { IonIcon } from '@ionic/react';
import { flame } from 'ionicons/icons';
import { NeoCard } from '../../components/NeoCard';

export const DailyStreak: React.FC = () => {
    return (
        <NeoCard color="blue" className="p-5 transition-transform hover:scale-[1.01]">
            <div className="flex items-center justify-between mb-4 relative z-10">
                <h3 className="text-xl font-black uppercase italic tracking-tighter text-black bg-white inline-block px-2 border-2 border-black -rotate-1">
                    Daily Streak
                </h3>
                <div className="bg-black text-white px-3 py-1 text-sm font-bold border-2 border-white rounded-md transform rotate-1">
                    3/7 LIT
                </div>
            </div>

            <div className="flex justify-between items-center px-1 relative z-10">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <IonIcon icon={flame} className="text-4xl text-neo-pink drop-shadow-[2px_2px_0_rgba(0,0,0,1)]" />
                    </div>
                ))}
                {[4, 5, 6, 7].map((i) => (
                    <div key={i} className="flex flex-col items-center gap-1">
                        <IonIcon icon={flame} className="text-4xl text-black opacity-30" />
                    </div>
                ))}
            </div>

            {/* Pattern overlay */}
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:20px_20px]"></div>
        </NeoCard>
    );
};
