import React from 'react';
import { NeoCard } from '../../components/NeoCard';
import { IonIcon } from '@ionic/react';
import { play, pause } from 'ionicons/icons';

interface AudioPlayerProps {
    duration: string;
    isPlaying?: boolean;
    onPlayPause?: () => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ duration, isPlaying = false, onPlayPause }) => {
    return (
        <NeoCard color="white" className="mb-6 p-4 !border-2">
            <div className="flex items-center gap-4">
                <button
                    onClick={onPlayPause}
                    className="w-12 h-12 flex items-center justify-center bg-black rounded-full text-white active:scale-95 transition-transform"
                >
                    <IonIcon icon={isPlaying ? pause : play} className="text-xl ml-0.5" />
                </button>

                <div className="flex-1">
                    <div className="flex items-center justify-between mb-1 text-xs font-bold uppercase tracking-wider">
                        <span>Voice Note</span>
                        <span>{duration}</span>
                    </div>
                    {/* Fake waveform visualization */}
                    <div className="h-8 flex items-center justify-between gap-0.5 opacity-50">
                        {[...Array(30)].map((_, i) => (
                            <div
                                key={i}
                                className="w-1 bg-black rounded-full"
                                // eslint-disable-next-line react-hooks/purity
                                style={{ height: `${Math.random() * 100}%` }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </NeoCard>
    );
};
