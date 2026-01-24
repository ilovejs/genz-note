import React from 'react';
import { IonIcon } from '@ionic/react';
import { notifications } from 'ionicons/icons';

export const DashboardHeader: React.FC = () => {
    return (
        <div className="sticky top-0 z-40 px-4 py-4 bg-neo-yellow/95 backdrop-blur-sm">
            <div className="flex items-center justify-between bg-black text-white p-4 border-4 border-black shadow-hard rounded-xl">
                <div className="flex items-center gap-3">
                    <div className="size-12 rounded-full border-2 border-white bg-neo-pink overflow-hidden shrink-0">
                        {/* Placeholder Avatar */}
                        <div className="bg-center bg-no-repeat bg-cover w-full h-full bg-gray-200"></div>
                    </div>
                    <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-neo-yellow">Welcome back</p>
                        <h2 className="text-2xl font-black leading-none mt-0.5">Alex's Hub</h2>
                    </div>
                </div>
                <button className="size-10 flex items-center justify-center rounded-lg bg-neo-yellow text-black border-2 border-white hover:bg-white transition-colors">
                    <IonIcon icon={notifications} className="text-xl font-bold" />
                </button>
            </div>
        </div>
    );
};
