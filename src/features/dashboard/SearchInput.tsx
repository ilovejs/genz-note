import React from 'react';
import { IonIcon } from '@ionic/react';
import { search } from 'ionicons/icons';

export const SearchInput: React.FC = () => {
    return (
        <div className="px-4 py-2">
            <label className="flex flex-col h-14 w-full">
                <div className="flex w-full flex-1 items-stretch bg-white border-3 border-black shadow-hard rounded-lg overflow-hidden group focus-within:ring-2 focus-within:ring-black">
                    <div className="text-black flex items-center justify-center pl-4">
                        <IonIcon icon={search} className="text-xl font-bold" />
                    </div>
                    <input
                        className="flex w-full min-w-0 flex-1 resize-none overflow-hidden text-black focus:outline-0 border-none bg-transparent h-full placeholder:text-black/50 px-4 pl-2 text-lg font-bold"
                        placeholder="Search notes..."
                    />
                </div>
            </label>
        </div>
    );
};
