import React from 'react';
import { IonIcon } from '@ionic/react';
import { arrowBack, ellipsisVertical, shareSocialOutline } from 'ionicons/icons';

interface NoteHeaderProps {
    title: string;
    date: string;
    onBack?: () => void;
}

export const NoteHeader: React.FC<NoteHeaderProps> = ({ title, date, onBack }) => {
    return (
        <div className="flex flex-col gap-2 mb-6">
            <div className="flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="w-10 h-10 flex items-center justify-center bg-white border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] active:translate-x-[2px] transition-all"
                >
                    <IonIcon icon={arrowBack} className="text-xl text-black" />
                </button>

                <div className="flex gap-2">
                    <button className="w-10 h-10 flex items-center justify-center bg-neo-blue border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] active:translate-x-[2px] transition-all">
                        <IonIcon icon={shareSocialOutline} className="text-xl text-black" />
                    </button>
                    <button className="w-10 h-10 flex items-center justify-center bg-neo-pink border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-[2px] active:translate-x-[2px] transition-all">
                        <IonIcon icon={ellipsisVertical} className="text-xl text-black" />
                    </button>
                </div>
            </div>

            <div className="mt-2">
                <div className="inline-block px-3 py-1 mb-2 text-xs font-bold border-2 border-black rounded-full bg-neo-lime">
                    {date}
                </div>
                <h1 className="text-3xl font-black leading-tight text-black uppercase tracking-tight">
                    {title}
                </h1>
            </div>
        </div>
    );
};
