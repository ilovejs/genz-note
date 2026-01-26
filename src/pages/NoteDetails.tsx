import React, { useState } from 'react';
import { IonPage, IonContent } from '@ionic/react';
import { arrowBack, shareOutline, chevronForward, chevronDown, starOutline, documentTextOutline, playOutline, pauseOutline } from 'ionicons/icons';
import { useHistory } from 'react-router-dom';
import { IonIcon } from '@ionic/react';

interface ActionItem {
    id: string;
    text: string;
    completed: boolean;
}

interface TranscriptSegment {
    time: string;
    speaker: string;
    text: string;
}

interface AccordionSectionProps {
    title: string;
    icon: any;
    bgColor: string;
    items: string[];
    isExpanded: boolean;
    onToggle: () => void;
}

const AccordionSection: React.FC<AccordionSectionProps> = ({
    title,
    icon,
    bgColor,
    items,
    isExpanded,
    onToggle
}) => {
    return (
        <div className="mb-3">
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between px-4 py-3 rounded-lg font-semibold text-black transition-all active:scale-[0.98]"
                style={{ backgroundColor: bgColor }}
            >
                <div className="flex items-center gap-2">
                    <IonIcon icon={icon} className="text-xl" />
                    <span className="text-base">{title}</span>
                </div>
                <IonIcon
                    icon={isExpanded ? chevronDown : chevronForward}
                    className={`text-xl transition-transform duration-300 ${isExpanded ? 'rotate-0' : ''}`}
                />
            </button>

            {isExpanded && (
                <div className="mt-2 space-y-2">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="px-4 py-3 rounded-lg bg-white border-2 border-gray-200 transition-all"
                        >
                            <p className="text-sm text-gray-800 leading-relaxed">{item}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const NoteDetails: React.FC = () => {
    const history = useHistory();

    // State
    const [keyPrinciplesExpanded, setKeyPrinciplesExpanded] = useState(true);
    const [applicationsExpanded, setApplicationsExpanded] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const [showCopyToast, setShowCopyToast] = useState(false);

    // Mock Data
    const summaryText = "Quantum computing leverages quantum-mechanical phenomena such as superposition and entanglement to perform computations. Unlike classical bits, quantum bits (qubits) can exist in multiple states simultaneously, enabling exponential parallelism for certain problems.";

    const keyPrinciples = [
        "Superposition: Qubits can exist in multiple states at once, unlike classical bits that are either 0 or 1.",
        "Entanglement: Qubits can be correlated with each other in ways that have no classical equivalent.",
        "Quantum Interference: Probability amplitudes can interfere constructively or destructively.",
        "Measurement: Observing a quantum system forces it to collapse into a definite state."
    ];

    const applications = [
        "Cryptography: Quantum computers could break current encryption methods, leading to post-quantum cryptography.",
        "Drug Discovery: Simulating molecular interactions at quantum level for pharmaceutical research.",
        "Optimization: Solving complex optimization problems in logistics, finance, and operations research.",
        "Machine Learning: Quantum algorithms could speed up certain machine learning tasks significantly."
    ];

    const handleCopySummary = () => {
        navigator.clipboard.writeText(summaryText);
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 2000);
    };

    const handleRegenerate = () => {
        // TODO: Implement regeneration with Gemini
        console.log('Regenerating with Gemini...');
    };

    return (
        <IonPage>
            <IonContent className="bg-[#F0F2F5]">
                <div className="min-h-screen bg-[#F0F2F5] pb-8">
                    {/* Top Navigation Bar */}
                    <div className="fixed top-0 left-0 right-0 bg-white z-50" style={{ height: '56px' }}>
                        <div className="flex items-center justify-between px-4 h-full">
                            <button
                                onClick={() => history.goBack()}
                                className="p-2 -ml-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors"
                            >
                                <IonIcon icon={arrowBack} className="text-2xl text-black" />
                            </button>
                            <button className="p-2 -mr-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors">
                                <IonIcon icon={shareOutline} className="text-2xl text-black" />
                            </button>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="pt-16 px-4 pb-8 max-w-lg mx-auto">
                        {/* Title Card */}
                        <div className="bg-white rounded-xl shadow-md p-5 mb-4">
                            <h1 className="text-xl font-bold text-black leading-tight mb-2">
                                Quantum Computing Fundamentals
                            </h1>
                            <p className="text-sm text-gray-500">Oct 24, 2024 • 12 min read</p>
                        </div>

                        {/* Audio Player Mini */}
                        <div className="bg-white rounded-xl shadow-md p-4 mb-4">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setIsPlaying(!isPlaying)}
                                    className="flex-shrink-0 w-12 h-12 rounded-full bg-[#4169E1] flex items-center justify-center text-white hover:bg-[#3150b8] active:scale-95 transition-all"
                                >
                                    <IonIcon icon={isPlaying ? pauseOutline : playOutline} className="text-xl" />
                                </button>
                                <div className="flex-1">
                                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-[#4169E1] rounded-full transition-all"
                                            style={{ width: isPlaying ? '35%' : '0%' }}
                                        />
                                    </div>
                                    <div className="flex justify-between mt-1 text-xs text-gray-500">
                                        <span>{isPlaying ? '4:23' : '0:00'}</span>
                                        <span>12:45</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Summary Card */}
                        <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: '#FFD700' }}>
                            <h2 className="font-bold text-base mb-3 text-black">AI Summary</h2>
                            <p className="text-sm leading-relaxed text-black mb-4">
                                {summaryText}
                            </p>
                            <button
                                onClick={handleCopySummary}
                                className="w-full py-2.5 px-4 rounded-lg font-bold text-sm text-white transition-all active:scale-[0.98]"
                                style={{ backgroundColor: '#FFA500' }}
                            >
                                Copy Summary
                            </button>
                        </div>

                        {/* Key Principles Section */}
                        <AccordionSection
                            title="Key Principles"
                            icon={starOutline}
                            bgColor="#FFC0CB"
                            items={keyPrinciples}
                            isExpanded={keyPrinciplesExpanded}
                            onToggle={() => setKeyPrinciplesExpanded(!keyPrinciplesExpanded)}
                        />

                        {/* Applications Section */}
                        <AccordionSection
                            title="Applications"
                            icon={documentTextOutline}
                            bgColor="#4169E1"
                            items={applications}
                            isExpanded={applicationsExpanded}
                            onToggle={() => setApplicationsExpanded(!applicationsExpanded)}
                        />

                        {/* Re-generate Button */}
                        <button
                            onClick={handleRegenerate}
                            className="w-full py-3 px-4 rounded-lg font-bold text-sm text-white transition-all active:scale-[0.98] shadow-md"
                            style={{ backgroundColor: '#007BFF' }}
                        >
                            Re-generate with Gemini
                        </button>
                    </div>

                    {/* Toast Notification */}
                    {showCopyToast && (
                        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50 animate-fade-in">
                            <p className="text-sm font-medium">Summary copied!</p>
                        </div>
                    )}
                </div>
            </IonContent>
        </IonPage>
    );
};

export default NoteDetails;
