import React from 'react';
import { NeoCard } from '../../components/NeoCard';

interface TranscriptSegment {
    time: string;
    text: string;
    speaker?: string;
}

interface TranscriptViewerProps {
    segments: TranscriptSegment[];
}

export const TranscriptViewer: React.FC<TranscriptViewerProps> = ({ segments }) => {
    return (
        <div className="mb-24">
            <h3 className="text-lg font-black uppercase mb-3">Transcript</h3>
            <NeoCard className="p-4 bg-white">
                <div className="space-y-4">
                    {segments.map((seg, i) => (
                        <div key={i} className="flex gap-3">
                            <span className="text-xs font-mono font-bold text-gray-400 mt-1">{seg.time}</span>
                            <div className="flex-1">
                                {seg.speaker && <div className="text-xs font-bold text-neo-purple mb-0.5">{seg.speaker}</div>}
                                <p className="text-black font-medium leading-relaxed">{seg.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </NeoCard>
        </div>
    );
};
