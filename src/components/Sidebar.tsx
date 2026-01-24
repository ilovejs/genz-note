import React from 'react';
import { home, statsChart, list, options, folder } from 'ionicons/icons';
import { NeoButton } from './NeoButton';

import { useHistory } from 'react-router-dom';

export const Sidebar: React.FC = () => {
    const history = useHistory();

    return (
        <aside className="w-[88px] bg-neo-blue border-r-4 border-black flex flex-col items-center py-6 gap-6 h-full shrink-0 z-50 overflow-y-auto no-scrollbar">
            {/* Logo */}
            <div className="mb-2">
                <div className="size-12 bg-black rounded-full border-4 border-white flex items-center justify-center shadow-hard-sm text-2xl">
                    ⚡
                </div>
            </div>

            {/* Nav Items */}
             <NeoButton variant="icon" icon={home} className="hover:bg-neo-yellow" onClick={() => history.push('/home')} />
            <NeoButton variant="icon" icon={statsChart} className="hover:bg-neo-pink" />
            <NeoButton variant="icon" icon={list} className="hover:bg-neo-lime" />
            <NeoButton variant="icon" icon={folder} className="hover:bg-neo-purple" onClick={() => history.push('/library')} />

            <div className="flex-1" />

            <NeoButton
                variant="icon"
                icon={options}
                className="hover:bg-neo-purple mb-4"
                onClick={() => history.push('/settings')}
            />
        </aside>
    );
};
