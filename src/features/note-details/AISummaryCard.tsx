import React from 'react';
import { NeoCard } from '../../components/NeoCard';
import { IonIcon } from '@ionic/react';
import { sparkles } from 'ionicons/icons';

interface AISummaryCardProps {
    summaryPoints: string[];
}

export const AISummaryCard: React.FC<AISummaryCardProps> = ({ summaryPoints }) => {
    return (
        <NeoCard color="yellow" className="mb-6 p-5">
            <div className="flex items-center gap-2 mb-4 border-b-4 border-black pb-2">
                <div className="bg-black text-neo-yellow p-1 rounded-md">
                    <IonIcon icon={sparkles} className="text-xl" />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tight">AI Integrated Summary</h2>
            </div>
            <ul className="space-y-3">
                {summaryPoints.map((point, index) => (
                    <li key={index} className="flex gap-3 text-sm font-bold leading-relaxed border-b-2 border-black/10 pb-2 last:border-0">
                        <span className="min-w-[6px] h-[6px] mt-2 rounded-full bg-black" />
                        {point}
                    </li>
                ))}
            </ul>
        </NeoCard>
    );
};
