import React, { useState } from 'react';
import { IonPage, IonContent, IonFab, IonFabButton, IonIcon } from '@ionic/react';
import { chatbubbleEllipses } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';

import { NoteHeader } from '../features/note-details/NoteHeader';
import { AudioPlayer } from '../features/note-details/AudioPlayer';
import { AISummaryCard } from '../features/note-details/AISummaryCard';
import { ActionItemsList } from '../features/note-details/ActionItemsList';
import { TranscriptViewer } from '../features/note-details/TranscriptViewer';

const NoteDetails: React.FC = () => {
    const history = useHistory();

    // Mock Data
    const [actionItems, setActionItems] = useState([
        { id: '1', text: 'Update user personas based on interview', completed: false },
        { id: '2', text: 'Schedule follow-up with product team', completed: true },
        { id: '3', text: 'Share recording with stakeholders', completed: false },
    ]);

    const summaryPoints = [
        "User finds the 'Quick Add' feature most valuable but struggles with discovery.",
        "Navigation logic feels intuitive, but the icons are ambiguous.",
        "Needs a dark mode option for late-night usage."
    ];

    const transcriptSegments = [
        { time: "00:00", speaker: "Interviewer", text: "So, thanks for joining us today. Can you tell me about how you usually start your workflow?" },
        { time: "00:15", speaker: "Participant", text: "Yeah, usually I open the dashboard first. I'm looking for the notifications, but sometimes they're hard to spot." },
        { time: "00:45", speaker: "Interviewer", text: "Interesting. Is that because of the color or the placement?" },
        { time: "00:52", speaker: "Participant", text: "Mostly the placement. I expect it top-right, but it's buried in the menu." }
    ];

    const handleToggleAction = (id: string) => {
        setActionItems(prev => prev.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };

    return (
        <IonPage>
            <IonContent className="bg-white" fullscreen>
                <div className="min-h-screen bg-white pb-20">
                    {/* Top Section with Pattern or Color */}
                    <div className="h-2 bg-neo-yellow w-full border-b-4 border-black" />

                    <div className="px-5 pt-6 max-w-2xl mx-auto">
                        <NoteHeader
                            title="UX Research Interview"
                            date="Oct 24, 2024"
                            onBack={() => history.goBack()}
                        />

                        <AudioPlayer
                            duration="12:45"
                        />

                        <div className="grid gap-2 mb-6">
                            <div className="flex gap-2 flex-wrap">
                                {['#research', '#ux', '#interview'].map(tag => (
                                    <span key={tag} className="px-2 py-1 text-xs font-bold border-2 border-black rounded bg-white hover:bg-neo-blue transition-colors cursor-pointer">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <AISummaryCard summaryPoints={summaryPoints} />

                        <ActionItemsList items={actionItems} onToggle={handleToggleAction} />

                        <TranscriptViewer segments={transcriptSegments} />
                    </div>
                </div>

                {/* FAB for AI Chat context */}
                <IonFab slot="fixed" vertical="bottom" horizontal="end" className="mb-6 mr-4">
                    <IonFabButton className="custom-fab border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-y-1 transition-all" style={{
                        '--background': 'var(--neo-purple)',
                        '--color': 'white'
                    }}>
                        <IonIcon icon={chatbubbleEllipses} />
                    </IonFabButton>
                </IonFab>
            </IonContent>
        </IonPage>
    );
};

export default NoteDetails;
